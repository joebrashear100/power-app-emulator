/**
 * Dynamic Control Renderer
 * Recursively renders Power App controls based on their metadata
 */

import React from 'react';
import { ControlComponents } from '../components/controls';
import { getComponentType, getLayoutType, isContainerControl } from '../mappers/controlMapper';
import { transformPropertiesToStyle } from '../mappers/propertyTransformer';

/**
 * DynamicControl - Renders a single control and its children
 */
export function DynamicControl({
  control,
  parentLayout = 'manual',
  devMode = false,
  onControlClick
}) {
  if (!control) return null;

  // Get the component type from the control registry
  const componentType = getComponentType(control.type);
  const Component = ControlComponents[componentType] || ControlComponents.Unknown;

  // Determine layout type if this is a container
  const layoutType = getLayoutType(control.variant);
  const isContainer = isContainerControl(control.type);

  // Build the style object
  const style = buildControlStyle(control, parentLayout, layoutType, isContainer, devMode);

  // Render children if this is a container
  const children = control.children?.map((child, index) => (
    <DynamicControl
      key={child.name || index}
      control={child}
      parentLayout={isContainer ? layoutType : parentLayout}
      devMode={devMode}
      onControlClick={onControlClick}
    />
  ));

  return (
    <Component
      control={control}
      style={style}
      devMode={devMode}
      onControlClick={onControlClick}
    >
      {children}
    </Component>
  );
}

/**
 * Build CSS style object for a control
 */
function buildControlStyle(control, parentLayout, layoutType, isContainer, devMode) {
  const props = control.properties || {};

  // Get base styles from property transformer
  const baseStyle = transformPropertiesToStyle(props);

  // Apply layout-specific styles
  const layoutStyle = buildLayoutStyle(parentLayout, layoutType, isContainer, props);

  // Combine styles
  const style = {
    ...baseStyle,
    ...layoutStyle
  };

  // Handle Z-index
  if (props.ZIndex !== undefined) {
    const zIndex = resolveNumericValue(props.ZIndex);
    if (zIndex !== undefined) {
      style.zIndex = zIndex;
    }
  }

  // Handle anchor points (transform-origin)
  if (props.Anchor !== undefined || props.AnchorPoint !== undefined) {
    style.transformOrigin = resolveAnchor(props.Anchor || props.AnchorPoint);
  }

  // Handle rotation
  if (props.Rotation !== undefined) {
    const rotation = resolveNumericValue(props.Rotation);
    if (rotation !== undefined && rotation !== 0) {
      style.transform = `rotate(${rotation}deg)`;
    }
  }

  // Handle scale
  if (props.Scale !== undefined) {
    const scale = resolveNumericValue(props.Scale);
    if (scale !== undefined && scale !== 1) {
      const existingTransform = style.transform || '';
      style.transform = `${existingTransform} scale(${scale})`.trim();
    }
  }

  // Handle aspect ratio for responsive containers
  if (props.AspectRatio !== undefined) {
    style.aspectRatio = resolveAspectRatioValue(props.AspectRatio);
  }

  // Handle min/max width/height for responsive design
  if (props.MinWidth !== undefined) {
    style.minWidth = resolvePixelValue(props.MinWidth);
  }
  if (props.MaxWidth !== undefined) {
    style.maxWidth = resolvePixelValue(props.MaxWidth);
  }
  if (props.MinHeight !== undefined) {
    style.minHeight = resolvePixelValue(props.MinHeight);
  }
  if (props.MaxHeight !== undefined) {
    style.maxHeight = resolvePixelValue(props.MaxHeight);
  }

  // Add dev mode visual indicators
  if (devMode) {
    style.outline = '1px dashed rgba(0, 120, 212, 0.3)';
    style.cursor = 'pointer';
  }

  return style;
}

/**
 * Build layout-specific styles based on parent layout and control properties
 */
function buildLayoutStyle(parentLayout, layoutType, isContainer, props) {
  const style = {};

  // Determine if we're in auto or manual layout
  const isAutoLayout = parentLayout.startsWith('auto');

  if (isAutoLayout) {
    // In auto layout (flexbox), use flex properties
    style.position = 'relative';

    // Handle flex sizing
    if (props.LayoutMinWidth !== undefined) {
      style.minWidth = resolvePixelValue(props.LayoutMinWidth);
    }
    if (props.LayoutMinHeight !== undefined) {
      style.minHeight = resolvePixelValue(props.LayoutMinHeight);
    }

    // Handle fill container options
    const fillHorizontal = resolveBoolean(props.FillPortions);
    const fillVertical = resolveBoolean(props.AlignInContainer);

    if (fillHorizontal || fillVertical) {
      style.flex = '1 1 auto';
    } else {
      style.flex = '0 0 auto';
    }

    // If width/height are specified, use them
    if (props.Width !== undefined && !isParentReference(props.Width)) {
      style.width = resolvePixelValue(props.Width);
      style.flexShrink = 0;
    }
    if (props.Height !== undefined && !isParentReference(props.Height)) {
      style.height = resolvePixelValue(props.Height);
      style.flexShrink = 0;
    }

  } else {
    // Manual layout - use absolute positioning
    style.position = 'absolute';

    // Use X, Y for positioning
    if (props.X !== undefined) {
      style.left = resolvePixelValue(props.X);
    }
    if (props.Y !== undefined) {
      style.top = resolvePixelValue(props.Y);
    }

    // Use Width, Height for sizing
    if (props.Width !== undefined) {
      style.width = resolvePixelValue(props.Width);
    }
    if (props.Height !== undefined) {
      style.height = resolvePixelValue(props.Height);
    }
  }

  // If this is a container, set up its internal layout
  if (isContainer) {
    if (layoutType.startsWith('auto')) {
      style.display = 'flex';

      // Determine flex direction
      if (layoutType === 'auto-horizontal' || props.LayoutDirection === '=LayoutDirection.Horizontal') {
        style.flexDirection = 'row';
      } else {
        style.flexDirection = 'column';
      }

      // Handle gap
      if (props.LayoutGap !== undefined) {
        style.gap = resolvePixelValue(props.LayoutGap);
      }

      // Handle alignment
      if (props.LayoutJustifyContent) {
        style.justifyContent = resolveJustify(props.LayoutJustifyContent);
      }
      if (props.LayoutAlignItems) {
        style.alignItems = resolveAlign(props.LayoutAlignItems);
      }

      // Handle wrap
      if (props.LayoutWrap) {
        style.flexWrap = 'wrap';
      }

    } else {
      // Manual layout container
      style.position = 'relative';
    }

    // Handle overflow
    if (props.Overflow) {
      style.overflow = resolveOverflow(props.Overflow);
    }
  }

  return style;
}

/**
 * Helper functions
 */

function resolvePixelValue(value) {
  if (value === null || value === undefined) return undefined;

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula) {
    if (value.staticValue !== null) {
      return typeof value.staticValue === 'number' ? `${value.staticValue}px` : value.staticValue;
    }
    // Handle parent references
    if (value.formula === 'Parent.Width' || value.formula === 'Parent.Height') {
      return '100%';
    }
    return 'auto';
  }

  // Handle formula strings
  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const formula = value.substring(1);
      if (formula === 'Parent.Width' || formula === 'Parent.Height') {
        return '100%';
      }
      const num = parseFloat(formula);
      if (!isNaN(num)) {
        return `${num}px`;
      }
      return 'auto';
    }
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return `${num}px`;
    }
    return value;
  }

  // Handle numbers
  if (typeof value === 'number') {
    return `${value}px`;
  }

  return undefined;
}

function isParentReference(value) {
  if (!value) return false;

  if (typeof value === 'object' && value.isFormula) {
    return value.formula?.includes('Parent.');
  }

  if (typeof value === 'string') {
    return value.includes('Parent.');
  }

  return false;
}

function resolveBoolean(value) {
  if (typeof value === 'boolean') return value;
  if (value === 'true' || value === '=true') return true;
  if (value === 'false' || value === '=false') return false;

  if (typeof value === 'object' && value.isFormula) {
    return value.staticValue || false;
  }

  return false;
}

function resolveJustify(value) {
  const map = {
    '=LayoutJustifyContent.Start': 'flex-start',
    '=LayoutJustifyContent.Center': 'center',
    '=LayoutJustifyContent.End': 'flex-end',
    '=LayoutJustifyContent.SpaceBetween': 'space-between'
  };
  return map[value] || 'flex-start';
}

function resolveAlign(value) {
  const map = {
    '=LayoutAlignItems.Start': 'flex-start',
    '=LayoutAlignItems.Center': 'center',
    '=LayoutAlignItems.End': 'flex-end',
    '=LayoutAlignItems.Stretch': 'stretch'
  };
  return map[value] || 'stretch';
}

function resolveOverflow(value) {
  const map = {
    '=Overflow.Scroll': 'auto',
    '=Overflow.Hidden': 'hidden',
    '=Overflow.Visible': 'visible'
  };
  return map[value] || 'visible';
}

/**
 * Resolve numeric value from various formats
 */
function resolveNumericValue(value) {
  if (value === null || value === undefined) return undefined;

  // Handle direct numbers
  if (typeof value === 'number') return value;

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula) {
    if (value.staticValue !== null && typeof value.staticValue === 'number') {
      return value.staticValue;
    }
    return undefined;
  }

  // Handle formula strings
  if (typeof value === 'string') {
    if (value.startsWith('=')) {
      const formula = value.substring(1);
      const num = parseFloat(formula);
      if (!isNaN(num)) return num;
    } else {
      const num = parseFloat(value);
      if (!isNaN(num)) return num;
    }
  }

  return undefined;
}

/**
 * Resolve anchor point value
 */
function resolveAnchor(value) {
  const anchorMap = {
    'Anchor.TopLeft': 'top left',
    'Anchor.TopCenter': 'top center',
    'Anchor.TopRight': 'top right',
    'Anchor.MiddleLeft': 'center left',
    'Anchor.MiddleCenter': 'center center',
    'Anchor.Center': 'center center',
    'Anchor.MiddleRight': 'center right',
    'Anchor.BottomLeft': 'bottom left',
    'Anchor.BottomCenter': 'bottom center',
    'Anchor.BottomRight': 'bottom right',
    // Short forms
    'TopLeft': 'top left',
    'TopCenter': 'top center',
    'TopRight': 'top right',
    'MiddleLeft': 'center left',
    'MiddleCenter': 'center center',
    'Center': 'center center',
    'MiddleRight': 'center right',
    'BottomLeft': 'bottom left',
    'BottomCenter': 'bottom center',
    'BottomRight': 'bottom right',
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
 * Resolve aspect ratio value
 */
function resolveAspectRatioValue(value) {
  if (!value) return undefined;

  // Handle numeric ratios
  if (typeof value === 'number') {
    return value;
  }

  // Handle string values
  if (typeof value === 'string') {
    // Handle formula strings
    if (value.startsWith('=')) {
      value = value.substring(1);
    }

    // Handle "16:9" format
    const colonMatch = value.match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
    if (colonMatch) {
      return `${colonMatch[1]} / ${colonMatch[2]}`;
    }

    // Handle "16/9" format
    const slashMatch = value.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (slashMatch) {
      return `${slashMatch[1]} / ${slashMatch[2]}`;
    }

    // Handle direct numeric string
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return num;
    }
  }

  // Handle formula objects
  if (typeof value === 'object' && value.isFormula && value.staticValue !== null) {
    return resolveAspectRatioValue(value.staticValue);
  }

  return undefined;
}

export default DynamicControl;
