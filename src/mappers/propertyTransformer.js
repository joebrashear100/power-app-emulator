/**
 * Property Transformer
 * Converts Power App properties to React/CSS properties
 */

/**
 * Transform Power App properties to CSS style object
 */
export function transformPropertiesToStyle(properties, parentContext = {}) {
  const style = {};

  if (!properties) return style;

  // Position properties
  if (properties.X !== undefined) {
    style.left = resolveValue(properties.X, 'px', parentContext);
  }
  if (properties.Y !== undefined) {
    style.top = resolveValue(properties.Y, 'px', parentContext);
  }

  // Size properties
  if (properties.Width !== undefined) {
    style.width = resolveValue(properties.Width, 'px', parentContext, 'width');
  }
  if (properties.Height !== undefined) {
    style.height = resolveValue(properties.Height, 'px', parentContext, 'height');
  }

  // Color properties
  if (properties.Fill !== undefined) {
    style.backgroundColor = resolveColor(properties.Fill);
  }
  if (properties.Color !== undefined) {
    style.color = resolveColor(properties.Color);
  }
  if (properties.BorderColor !== undefined) {
    style.borderColor = resolveColor(properties.BorderColor);
  }
  if (properties.HoverFill !== undefined) {
    // Store for hover state handling
    style['--hover-fill'] = resolveColor(properties.HoverFill);
  }
  if (properties.PressedFill !== undefined) {
    style['--pressed-fill'] = resolveColor(properties.PressedFill);
  }

  // Border properties
  if (properties.BorderThickness !== undefined) {
    const thickness = resolveValue(properties.BorderThickness, 'px');
    style.borderWidth = thickness;
    style.borderStyle = 'solid';
  }

  // Border radius - supports individual corners and shorthand
  if (properties.BorderRadius !== undefined) {
    style.borderRadius = resolveValue(properties.BorderRadius, 'px');
  }
  // Individual corner border radius
  if (properties.RadiusTopLeft !== undefined) {
    style.borderTopLeftRadius = resolveValue(properties.RadiusTopLeft, 'px');
  }
  if (properties.RadiusTopRight !== undefined) {
    style.borderTopRightRadius = resolveValue(properties.RadiusTopRight, 'px');
  }
  if (properties.RadiusBottomLeft !== undefined) {
    style.borderBottomLeftRadius = resolveValue(properties.RadiusBottomLeft, 'px');
  }
  if (properties.RadiusBottomRight !== undefined) {
    style.borderBottomRightRadius = resolveValue(properties.RadiusBottomRight, 'px');
  }

  // Shadow/Drop Shadow properties
  if (properties.DropShadow !== undefined || properties.Shadow !== undefined) {
    const shadowEnabled = resolveBoolean(properties.DropShadow ?? properties.Shadow);
    if (shadowEnabled) {
      const shadowBlur = resolveValue(properties.ShadowBlur, '', {}, null) || 8;
      const shadowOffsetX = resolveValue(properties.ShadowOffsetX, '', {}, null) || 0;
      const shadowOffsetY = resolveValue(properties.ShadowOffsetY, '', {}, null) || 4;
      const shadowColor = resolveColor(properties.ShadowColor) || 'rgba(0, 0, 0, 0.25)';
      const shadowSpread = resolveValue(properties.ShadowSpread, '', {}, null) || 0;
      style.boxShadow = `${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowSpread}px ${shadowColor}`;
    }
  }

  // Explicit box shadow property
  if (properties.BoxShadow !== undefined) {
    style.boxShadow = resolveBoxShadow(properties.BoxShadow);
  }

  // Gradient fill support
  if (properties.GradientFill !== undefined || properties.Gradient !== undefined) {
    const gradient = resolveGradient(properties.GradientFill || properties.Gradient);
    if (gradient) {
      style.background = gradient;
    }
  }

  // Z-Index / Layer ordering
  if (properties.ZIndex !== undefined) {
    style.zIndex = resolveValue(properties.ZIndex);
  }

  // Typography
  if (properties.Font !== undefined) {
    style.fontFamily = resolveFontFamily(properties.Font);
  }
  if (properties.FontSize !== undefined) {
    style.fontSize = resolveValue(properties.FontSize, 'px');
  }
  if (properties.FontWeight !== undefined) {
    style.fontWeight = resolveFontWeight(properties.FontWeight);
  }
  if (properties.FontStyle !== undefined) {
    style.fontStyle = properties.FontStyle === 'Italic' ? 'italic' : 'normal';
  }
  if (properties.Underline !== undefined) {
    style.textDecoration = properties.Underline ? 'underline' : 'none';
  }
  if (properties.Align !== undefined) {
    style.textAlign = resolveTextAlign(properties.Align);
  }
  if (properties.VerticalAlign !== undefined) {
    style.verticalAlign = resolveVerticalAlign(properties.VerticalAlign);
  }

  // Layout properties (for containers)
  if (properties.LayoutDirection !== undefined) {
    style.flexDirection = resolveLayoutDirection(properties.LayoutDirection);
  }
  if (properties.LayoutGap !== undefined) {
    style.gap = resolveValue(properties.LayoutGap, 'px');
  }
  if (properties.LayoutJustifyContent !== undefined) {
    style.justifyContent = resolveJustifyContent(properties.LayoutJustifyContent);
  }
  if (properties.LayoutAlignItems !== undefined) {
    style.alignItems = resolveAlignItems(properties.LayoutAlignItems);
  }
  if (properties.LayoutWrap !== undefined) {
    style.flexWrap = properties.LayoutWrap ? 'wrap' : 'nowrap';
  }

  // Padding
  if (properties.PaddingTop !== undefined) {
    style.paddingTop = resolveValue(properties.PaddingTop, 'px');
  }
  if (properties.PaddingBottom !== undefined) {
    style.paddingBottom = resolveValue(properties.PaddingBottom, 'px');
  }
  if (properties.PaddingLeft !== undefined) {
    style.paddingLeft = resolveValue(properties.PaddingLeft, 'px');
  }
  if (properties.PaddingRight !== undefined) {
    style.paddingRight = resolveValue(properties.PaddingRight, 'px');
  }

  // Visibility
  if (properties.Visible !== undefined) {
    const visible = resolveBoolean(properties.Visible);
    if (visible === false) {
      style.display = 'none';
    }
  }

  // Opacity
  if (properties.Transparency !== undefined) {
    // Power Apps uses Transparency (0 = opaque, 1 = transparent)
    const transparency = resolveValue(properties.Transparency);
    if (typeof transparency === 'number') {
      style.opacity = 1 - transparency;
    }
  }

  // Overflow
  if (properties.Overflow !== undefined) {
    style.overflow = resolveOverflow(properties.Overflow);
  }

  return style;
}

/**
 * Resolve a value, handling formulas and static values
 */
function resolveValue(value, unit = '', parentContext = {}, dimension = null) {
  if (value === null || value === undefined) return undefined;

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula) {
    // Try static value first
    if (value.staticValue !== null) {
      return formatValue(value.staticValue, unit);
    }

    // Handle common parent references
    if (value.formula === 'Parent.Width') {
      return '100%';
    }
    if (value.formula === 'Parent.Height') {
      return '100%';
    }

    // For complex formulas, return a default
    return dimension === 'width' ? '100%' : 'auto';
  }

  // Handle direct values
  if (typeof value === 'number') {
    return `${value}${unit}`;
  }

  if (typeof value === 'string') {
    // Check if it's a formula string starting with =
    if (value.startsWith('=')) {
      const formula = value.substring(1);

      // Handle RGBA
      const rgbaMatch = formula.match(/^RGBA\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/i);
      if (rgbaMatch) {
        return `rgba(${rgbaMatch[1]}, ${rgbaMatch[2]}, ${rgbaMatch[3]}, ${rgbaMatch[4]})`;
      }

      // Handle simple numbers
      const numberMatch = formula.match(/^(\d+(?:\.\d+)?)$/);
      if (numberMatch) {
        return `${parseFloat(numberMatch[1])}${unit}`;
      }

      // Handle Parent references
      if (formula === 'Parent.Width') return '100%';
      if (formula === 'Parent.Height') return '100%';

      // Default for complex formulas
      return dimension === 'width' ? '100%' : 'auto';
    }

    // Non-formula string
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return `${num}${unit}`;
    }
    return value;
  }

  return undefined;
}

function formatValue(value, unit) {
  if (typeof value === 'number') {
    return `${value}${unit}`;
  }
  return value;
}

/**
 * Resolve color value
 */
function resolveColor(value) {
  if (!value) return undefined;

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula) {
    if (value.staticValue) return value.staticValue;

    // Try to parse from formula
    return parseColorFormula(value.formula) || 'transparent';
  }

  // Handle formula strings
  if (typeof value === 'string' && value.startsWith('=')) {
    return parseColorFormula(value.substring(1)) || 'transparent';
  }

  return value;
}

function parseColorFormula(formula) {
  // Handle RGBA
  const rgbaMatch = formula.match(/^RGBA\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/i);
  if (rgbaMatch) {
    return `rgba(${rgbaMatch[1]}, ${rgbaMatch[2]}, ${rgbaMatch[3]}, ${rgbaMatch[4]})`;
  }

  // Handle Color constants
  const colorConstants = {
    'Color.White': '#ffffff',
    'Color.Black': '#000000',
    'Color.Red': '#ff0000',
    'Color.Green': '#00ff00',
    'Color.Blue': '#0000ff',
    'Color.Yellow': '#ffff00',
    'Color.Transparent': 'transparent'
  };

  if (colorConstants[formula]) {
    return colorConstants[formula];
  }

  return null;
}

/**
 * Resolve font family
 */
function resolveFontFamily(value) {
  const fontMap = {
    'Font.Segoe UI': "'Segoe UI', sans-serif",
    'Font.Arial': 'Arial, sans-serif',
    'Font.Verdana': 'Verdana, sans-serif',
    'Font.Courier New': "'Courier New', monospace",
    'Font.Georgia': 'Georgia, serif',
    'Font.Lato': "'Lato', sans-serif"
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const font = value.substring(1);
      return fontMap[font] || "'Segoe UI', sans-serif";
    }
    return fontMap[value] || value;
  }

  return "'Segoe UI', sans-serif";
}

/**
 * Resolve font weight
 */
function resolveFontWeight(value) {
  const weightMap = {
    'FontWeight.Normal': 400,
    'FontWeight.Bold': 700,
    'FontWeight.Lighter': 300,
    'FontWeight.Semibold': 600
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const weight = value.substring(1);
      return weightMap[weight] || 400;
    }
    return weightMap[value] || 400;
  }

  return typeof value === 'number' ? value : 400;
}

/**
 * Resolve text alignment
 */
function resolveTextAlign(value) {
  const alignMap = {
    'Align.Left': 'left',
    'Align.Center': 'center',
    'Align.Right': 'right',
    'Align.Justify': 'justify'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const align = value.substring(1);
      return alignMap[align] || 'left';
    }
    return alignMap[value] || value.toLowerCase();
  }

  return 'left';
}

/**
 * Resolve vertical alignment
 */
function resolveVerticalAlign(value) {
  const alignMap = {
    'VerticalAlign.Top': 'top',
    'VerticalAlign.Middle': 'middle',
    'VerticalAlign.Bottom': 'bottom'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const align = value.substring(1);
      return alignMap[align] || 'middle';
    }
    return alignMap[value] || value.toLowerCase();
  }

  return 'middle';
}

/**
 * Resolve layout direction (for flex containers)
 */
function resolveLayoutDirection(value) {
  const directionMap = {
    'LayoutDirection.Vertical': 'column',
    'LayoutDirection.Horizontal': 'row'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const direction = value.substring(1);
      return directionMap[direction] || 'column';
    }
    return directionMap[value] || value.toLowerCase();
  }

  return 'column';
}

/**
 * Resolve justify content
 */
function resolveJustifyContent(value) {
  const justifyMap = {
    'LayoutJustifyContent.Start': 'flex-start',
    'LayoutJustifyContent.Center': 'center',
    'LayoutJustifyContent.End': 'flex-end',
    'LayoutJustifyContent.SpaceBetween': 'space-between',
    'LayoutJustifyContent.SpaceAround': 'space-around'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const justify = value.substring(1);
      return justifyMap[justify] || 'flex-start';
    }
    return justifyMap[value] || 'flex-start';
  }

  return 'flex-start';
}

/**
 * Resolve align items
 */
function resolveAlignItems(value) {
  const alignMap = {
    'LayoutAlignItems.Start': 'flex-start',
    'LayoutAlignItems.Center': 'center',
    'LayoutAlignItems.End': 'flex-end',
    'LayoutAlignItems.Stretch': 'stretch'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const align = value.substring(1);
      return alignMap[align] || 'stretch';
    }
    return alignMap[value] || 'stretch';
  }

  return 'stretch';
}

/**
 * Resolve overflow
 */
function resolveOverflow(value) {
  const overflowMap = {
    'Overflow.Scroll': 'auto',
    'Overflow.Hidden': 'hidden',
    'Overflow.Visible': 'visible'
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const overflow = value.substring(1);
      return overflowMap[overflow] || 'visible';
    }
    return overflowMap[value] || value.toLowerCase();
  }

  return 'visible';
}

/**
 * Resolve boolean value
 */
function resolveBoolean(value) {
  if (typeof value === 'boolean') return value;
  if (value === 'true' || value === '=true') return true;
  if (value === 'false' || value === '=false') return false;

  if (typeof value === 'object' && value.isFormula) {
    if (value.staticValue !== null) return value.staticValue;
    // For complex formulas, default to true (visible)
    return true;
  }

  return true;
}

/**
 * Get the value from a property (extracting from formula if needed)
 */
export function getPropertyValue(property, defaultValue = null) {
  if (property === null || property === undefined) return defaultValue;

  if (typeof property === 'object' && property.isFormula) {
    return property.staticValue !== null ? property.staticValue : defaultValue;
  }

  if (typeof property === 'string' && property.startsWith('=')) {
    // Try to extract simple value
    const formula = property.substring(1);

    // Handle quoted strings
    const stringMatch = formula.match(/^"([^"]*)"$/);
    if (stringMatch) return stringMatch[1];

    // Handle numbers
    const numberMatch = formula.match(/^(\d+(?:\.\d+)?)$/);
    if (numberMatch) return parseFloat(numberMatch[1]);

    // Handle booleans
    if (formula === 'true') return true;
    if (formula === 'false') return false;

    return defaultValue;
  }

  return property;
}

/**
 * Resolve box shadow value
 */
function resolveBoxShadow(value) {
  if (!value) return undefined;

  // Handle Power Apps shadow presets
  const shadowPresets = {
    'Shadow.None': 'none',
    'Shadow.Light': '0 2px 4px rgba(0, 0, 0, 0.1)',
    'Shadow.Medium': '0 4px 8px rgba(0, 0, 0, 0.15)',
    'Shadow.Heavy': '0 8px 16px rgba(0, 0, 0, 0.2)',
    'Shadow.Soft': '0 4px 12px rgba(0, 0, 0, 0.08)',
    'Shadow.Hard': '0 2px 4px rgba(0, 0, 0, 0.3)',
    'Shadow.Inner': 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const preset = value.substring(1);
      if (shadowPresets[preset]) return shadowPresets[preset];
    }
    if (shadowPresets[value]) return shadowPresets[value];
    return value; // Return as-is if it's already a CSS shadow value
  }

  return undefined;
}

/**
 * Resolve gradient value
 */
function resolveGradient(value) {
  if (!value) return undefined;

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula) {
    return parseGradientFormula(value.formula);
  }

  // Handle formula strings
  if (typeof value === 'string' && value.startsWith('=')) {
    return parseGradientFormula(value.substring(1));
  }

  // Handle direct CSS gradient strings
  if (typeof value === 'string' && (
    value.includes('linear-gradient') ||
    value.includes('radial-gradient') ||
    value.includes('conic-gradient')
  )) {
    return value;
  }

  return undefined;
}

/**
 * Parse Power Apps gradient formula
 */
function parseGradientFormula(formula) {
  if (!formula) return null;

  // Handle ColorValue gradients like ColorValue("#ff0000")
  // Handle LinearGradient function
  const linearMatch = formula.match(/LinearGradient\s*\(\s*(.+)\s*\)/i);
  if (linearMatch) {
    const params = linearMatch[1];
    // Try to parse gradient direction and color stops
    return `linear-gradient(180deg, ${parseGradientParams(params)})`;
  }

  // Handle RadialGradient function
  const radialMatch = formula.match(/RadialGradient\s*\(\s*(.+)\s*\)/i);
  if (radialMatch) {
    const params = radialMatch[1];
    return `radial-gradient(circle, ${parseGradientParams(params)})`;
  }

  // Power Apps gradient preset patterns
  const gradientPresets = {
    'Gradient.Horizontal': 'linear-gradient(90deg, var(--start-color, #0078d4), var(--end-color, #00bcf2))',
    'Gradient.Vertical': 'linear-gradient(180deg, var(--start-color, #0078d4), var(--end-color, #00bcf2))',
    'Gradient.Diagonal': 'linear-gradient(45deg, var(--start-color, #0078d4), var(--end-color, #00bcf2))',
    'Gradient.Radial': 'radial-gradient(circle, var(--start-color, #0078d4), var(--end-color, #00bcf2))',
  };

  if (gradientPresets[formula]) {
    return gradientPresets[formula];
  }

  return null;
}

/**
 * Parse gradient parameters from formula
 */
function parseGradientParams(params) {
  // Split by comma but not within parentheses
  const parts = [];
  let current = '';
  let depth = 0;

  for (const char of params) {
    if (char === '(') depth++;
    if (char === ')') depth--;
    if (char === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current.trim());

  // Convert each part to a CSS color
  const colors = parts.map(part => {
    // Check for RGBA
    const rgbaMatch = part.match(/RGBA\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)/i);
    if (rgbaMatch) {
      return `rgba(${rgbaMatch[1]}, ${rgbaMatch[2]}, ${rgbaMatch[3]}, ${rgbaMatch[4]})`;
    }

    // Check for color constants
    const colorConstant = part.match(/Color\.(\w+)/i);
    if (colorConstant) {
      const colorMap = {
        'White': '#ffffff',
        'Black': '#000000',
        'Red': '#ff0000',
        'Green': '#00ff00',
        'Blue': '#0000ff',
        'Yellow': '#ffff00',
        'Purple': '#800080',
        'Orange': '#ffa500',
        'Gray': '#808080',
        'Transparent': 'transparent'
      };
      return colorMap[colorConstant[1]] || '#0078d4';
    }

    // Check for hex color
    if (part.match(/^#[0-9a-fA-F]{3,8}$/)) {
      return part;
    }

    return '#0078d4'; // Default color
  });

  return colors.join(', ');
}

/**
 * Resolve anchor point for positioning
 * Returns transform-origin value based on Power Apps anchor
 */
export function resolveAnchorPoint(value) {
  const anchorMap = {
    'Anchor.TopLeft': 'top left',
    'Anchor.TopCenter': 'top center',
    'Anchor.TopRight': 'top right',
    'Anchor.MiddleLeft': 'center left',
    'Anchor.MiddleCenter': 'center center',
    'Anchor.MiddleRight': 'center right',
    'Anchor.BottomLeft': 'bottom left',
    'Anchor.BottomCenter': 'bottom center',
    'Anchor.BottomRight': 'bottom right',
  };

  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const anchor = value.substring(1);
      return anchorMap[anchor] || 'center center';
    }
    return anchorMap[value] || 'center center';
  }

  return 'center center';
}

/**
 * Resolve responsive sizing value
 */
export function resolveResponsiveSize(value, containerSize) {
  if (!value) return undefined;

  // Handle percentage values
  if (typeof value === 'string' && value.endsWith('%')) {
    return value;
  }

  // Handle formula objects with responsive calculations
  if (typeof value === 'object' && value.isFormula) {
    const formula = value.formula;

    // Handle Parent.Width / Parent.Height
    if (formula === 'Parent.Width' || formula === 'Parent.Height') {
      return '100%';
    }

    // Handle percentage of parent (e.g., Parent.Width * 0.5)
    const percentMatch = formula.match(/Parent\.(Width|Height)\s*\*\s*([\d.]+)/);
    if (percentMatch) {
      const percent = parseFloat(percentMatch[2]) * 100;
      return `${percent}%`;
    }

    // Handle subtraction from parent (e.g., Parent.Width - 20)
    const subMatch = formula.match(/Parent\.(Width|Height)\s*-\s*(\d+)/);
    if (subMatch) {
      return `calc(100% - ${subMatch[2]}px)`;
    }

    // Handle min/max constraints
    const minMatch = formula.match(/Max\s*\(\s*(\d+)\s*,\s*Parent\.(Width|Height)\s*\)/i);
    if (minMatch) {
      return `max(${minMatch[1]}px, 100%)`;
    }

    const maxMatch = formula.match(/Min\s*\(\s*(\d+)\s*,\s*Parent\.(Width|Height)\s*\)/i);
    if (maxMatch) {
      return `min(${maxMatch[1]}px, 100%)`;
    }
  }

  // Handle string formulas
  if (typeof value === 'string' && value.startsWith('=')) {
    const formula = value.substring(1);

    if (formula === 'Parent.Width' || formula === 'Parent.Height') {
      return '100%';
    }

    const percentMatch = formula.match(/Parent\.(Width|Height)\s*\*\s*([\d.]+)/);
    if (percentMatch) {
      const percent = parseFloat(percentMatch[2]) * 100;
      return `${percent}%`;
    }

    const subMatch = formula.match(/Parent\.(Width|Height)\s*-\s*(\d+)/);
    if (subMatch) {
      return `calc(100% - ${subMatch[2]}px)`;
    }
  }

  return undefined;
}

/**
 * Get aspect ratio from properties
 */
export function resolveAspectRatio(value) {
  if (!value) return undefined;

  // Handle numeric ratios
  if (typeof value === 'number') {
    return value;
  }

  // Handle string ratios like "16:9" or "4/3"
  if (typeof value === 'string') {
    const colonMatch = value.match(/^(\d+):(\d+)$/);
    if (colonMatch) {
      return `${colonMatch[1]} / ${colonMatch[2]}`;
    }

    const slashMatch = value.match(/^(\d+)\/(\d+)$/);
    if (slashMatch) {
      return `${slashMatch[1]} / ${slashMatch[2]}`;
    }
  }

  return undefined;
}

export default {
  transformPropertiesToStyle,
  getPropertyValue,
  resolveAnchorPoint,
  resolveResponsiveSize,
  resolveAspectRatio
};
