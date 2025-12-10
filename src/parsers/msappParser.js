import JSZip from 'jszip';
import yaml from 'js-yaml';

/**
 * MSAPP Parser
 * Extracts and parses Power App solution files (.msapp)
 *
 * .msapp files are ZIP archives containing:
 * - Src/*.pa.yaml - Screen definitions in YAML format
 * - Properties.json - App properties
 * - Header.json - App metadata
 * - Assets/ - Images and media files
 */

export class MsappParser {
  constructor() {
    this.zip = null;
    this.screens = {};
    this.properties = null;
    this.header = null;
    this.assets = [];
  }

  /**
   * Parse an .msapp file
   * @param {File|ArrayBuffer} file - The .msapp file to parse
   * @returns {Promise<Object>} - Parsed app metadata
   */
  async parse(file) {
    try {
      // Load the ZIP file
      this.zip = await JSZip.loadAsync(file);

      // Extract all components
      const [screens, properties, header, assets] = await Promise.all([
        this.extractScreens(),
        this.extractAppProperties(),
        this.extractHeader(),
        this.extractAssets()
      ]);

      return {
        screens,
        properties,
        header,
        assets,
        screenNames: Object.keys(screens)
      };
    } catch (error) {
      console.error('Failed to parse MSAPP file:', error);
      throw new Error(`Failed to parse MSAPP file: ${error.message}`);
    }
  }

  /**
   * Extract all screen definitions from Src/*.pa.yaml files
   */
  async extractScreens() {
    const screens = {};
    const srcFiles = [];

    // Find all .pa.yaml files in Src folder
    // Handle both forward slashes (Unix) and backslashes (Windows ZIP paths)
    this.zip.forEach((relativePath, file) => {
      const normalizedPath = relativePath.replace(/\\/g, '/');
      const isScreenFile = normalizedPath.startsWith('Src/') &&
                           normalizedPath.endsWith('.pa.yaml') &&
                           !normalizedPath.includes('App.pa.yaml') &&
                           !normalizedPath.includes('_EditorState') &&
                           !file.dir;
      if (isScreenFile) {
        srcFiles.push({ path: relativePath, normalizedPath, file });
      }
    });

    // Parse each screen file
    for (const { path, normalizedPath, file } of srcFiles) {
      try {
        const content = await file.async('text');
        const parsed = yaml.load(content);

        // Extract screen name from filename (use normalized path)
        const screenName = normalizedPath.replace('Src/', '').replace('.pa.yaml', '');

        // Process the parsed YAML
        if (parsed) {
          screens[screenName] = this.processScreenYaml(parsed, screenName);
        }
      } catch (error) {
        console.warn(`Failed to parse ${path}:`, error.message);
      }
    }

    return screens;
  }

  /**
   * Process parsed YAML into a normalized screen structure
   */
  processScreenYaml(parsed, screenName) {
    // Handle different YAML structures
    // Some files have Screens: { ScreenName: {...} }
    // Others have the screen directly

    let screenData = parsed;

    if (parsed.Screens) {
      // Get the first (and usually only) screen from Screens object
      const screenKey = Object.keys(parsed.Screens)[0];
      screenData = parsed.Screens[screenKey];
    }

    return {
      name: screenName,
      properties: this.extractControlProperties(screenData),
      children: this.extractChildren(screenData.Children || []),
      rawData: screenData
    };
  }

  /**
   * Extract properties from a control/screen definition
   */
  extractControlProperties(data) {
    if (!data || !data.Properties) return {};

    const props = {};
    for (const [key, value] of Object.entries(data.Properties)) {
      props[key] = this.parsePropertyValue(value);
    }
    return props;
  }

  /**
   * Parse a property value, handling formulas and static values
   */
  parsePropertyValue(value) {
    if (value === null || value === undefined) return null;

    // If it's already a primitive, return as-is
    if (typeof value !== 'string') return value;

    // Check if it's a formula (starts with =)
    if (value.startsWith('=')) {
      return {
        isFormula: true,
        formula: value.substring(1),
        rawValue: value,
        // Try to extract static value from simple formulas
        staticValue: this.extractStaticValue(value.substring(1))
      };
    }

    return value;
  }

  /**
   * Extract static value from simple formulas
   * e.g., "RGBA(255, 255, 255, 1)" -> "rgba(255, 255, 255, 1)"
   */
  extractStaticValue(formula) {
    // Handle RGBA
    const rgbaMatch = formula.match(/^RGBA\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/i);
    if (rgbaMatch) {
      return `rgba(${rgbaMatch[1]}, ${rgbaMatch[2]}, ${rgbaMatch[3]}, ${rgbaMatch[4]})`;
    }

    // Handle simple numbers
    const numberMatch = formula.match(/^(\d+(?:\.\d+)?)$/);
    if (numberMatch) {
      return parseFloat(numberMatch[1]);
    }

    // Handle quoted strings
    const stringMatch = formula.match(/^"([^"]*)"$/);
    if (stringMatch) {
      return stringMatch[1];
    }

    // Handle boolean
    if (formula === 'true') return true;
    if (formula === 'false') return false;

    // Can't extract static value
    return null;
  }

  /**
   * Extract children controls recursively
   */
  extractChildren(children) {
    if (!children || !Array.isArray(children)) return [];

    return children.map(child => {
      // Each child is an object with a single key (the control name)
      const controlName = Object.keys(child)[0];
      const controlData = child[controlName];

      return this.processControl(controlName, controlData);
    });
  }

  /**
   * Process a single control
   */
  processControl(name, data) {
    if (!data) return null;

    // Extract control type and version from Control property
    // e.g., "TextInput@0.0.54" -> { type: "TextInput", version: "0.0.54" }
    const controlInfo = this.parseControlType(data.Control);

    return {
      name,
      type: controlInfo.type,
      version: controlInfo.version,
      variant: data.Variant || null,
      properties: this.extractControlProperties(data),
      children: this.extractChildren(data.Children || []),
      rawData: data
    };
  }

  /**
   * Parse control type string
   * e.g., "TextInput@0.0.54" -> { type: "TextInput", version: "0.0.54" }
   */
  parseControlType(controlString) {
    if (!controlString) return { type: 'Unknown', version: null };

    const match = controlString.match(/^([^@]+)(?:@(.+))?$/);
    if (match) {
      return {
        type: match[1],
        version: match[2] || null
      };
    }

    return { type: controlString, version: null };
  }

  /**
   * Extract app properties from Properties.json
   */
  async extractAppProperties() {
    try {
      const file = this.zip.file('Properties.json');
      if (!file) return null;

      const content = await file.async('text');
      return JSON.parse(content);
    } catch (error) {
      console.warn('Failed to extract Properties.json:', error.message);
      return null;
    }
  }

  /**
   * Extract header info from Header.json
   */
  async extractHeader() {
    try {
      const file = this.zip.file('Header.json');
      if (!file) return null;

      const content = await file.async('text');
      return JSON.parse(content);
    } catch (error) {
      console.warn('Failed to extract Header.json:', error.message);
      return null;
    }
  }

  /**
   * Extract asset references
   */
  async extractAssets() {
    const assets = [];

    this.zip.forEach((relativePath, file) => {
      if (relativePath.startsWith('Assets/') && !file.dir) {
        assets.push({
          path: relativePath,
          name: relativePath.replace('Assets/', '')
        });
      }
    });

    return assets;
  }

  /**
   * Get asset as data URL (for images)
   */
  async getAssetAsDataUrl(assetPath) {
    try {
      const file = this.zip.file(assetPath);
      if (!file) return null;

      const data = await file.async('base64');
      const extension = assetPath.split('.').pop().toLowerCase();
      const mimeType = this.getMimeType(extension);

      return `data:${mimeType};base64,${data}`;
    } catch (error) {
      console.warn(`Failed to extract asset ${assetPath}:`, error.message);
      return null;
    }
  }

  /**
   * Get MIME type from file extension
   */
  getMimeType(extension) {
    const mimeTypes = {
      'png': 'image/png',
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'gif': 'image/gif',
      'svg': 'image/svg+xml',
      'ico': 'image/x-icon',
      'webp': 'image/webp'
    };
    return mimeTypes[extension] || 'application/octet-stream';
  }
}

export default MsappParser;
