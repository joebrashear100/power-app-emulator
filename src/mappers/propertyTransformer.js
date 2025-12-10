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
  if (properties.BorderRadius !== undefined) {
    style.borderRadius = resolveValue(properties.BorderRadius, 'px');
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

export default {
  transformPropertiesToStyle,
  getPropertyValue
};
