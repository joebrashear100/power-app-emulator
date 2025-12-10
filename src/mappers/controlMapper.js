/**
 * Control Mapper
 * Maps Power App control types to React/Fluent UI components
 */

// Control type registry - maps Power App control names to component types
export const controlRegistry = {
  // Input Controls
  'TextInput': 'TextInput',
  'Text': 'Text',
  'Button': 'Button',
  'ComboBox': 'ComboBox',
  'DatePicker': 'DatePicker',
  'TimePicker': 'TimePicker',
  'Radio': 'Radio',
  'Checkbox': 'Checkbox',
  'Toggle': 'Toggle',
  'Slider': 'Slider',
  'Rating': 'Rating',

  // Layout/Container Controls
  'GroupContainer': 'GroupContainer',
  'Container': 'Container',
  'Gallery': 'Gallery',
  'TabList': 'TabList',
  'Form': 'Form',
  'EditForm': 'Form',
  'DisplayForm': 'Form',

  // Display Controls
  'Label': 'Text',
  'Icon': 'Icon',
  'Image': 'Image',
  'Header': 'Header',
  'HtmlViewer': 'HtmlViewer',
  'Rectangle': 'Rectangle',
  'Circle': 'Circle',

  // Specialized Controls
  'InfoButton': 'InfoButton',
  'AddMedia': 'AddMedia',
  'TabListDataField': 'TabListDataField',
  'RadioDataField': 'RadioDataField',
  'ComboBoxDataField': 'ComboBoxDataField',
  'TextInputDataField': 'TextInputDataField',
  'DatePickerDataField': 'DatePickerDataField',

  // Modern Controls (v2)
  'Button_v2': 'Button',
  'Text_v2': 'Text',
  'TextInput_v2': 'TextInput',

  // Fallback
  'Unknown': 'Unknown'
};

/**
 * Get the component type for a Power App control
 */
export function getComponentType(controlType) {
  return controlRegistry[controlType] || 'Unknown';
}

/**
 * Control property mappings - how to transform props for each control type
 */
export const controlPropertyMappings = {
  'TextInput': {
    // Power App prop -> React prop
    'Default': 'defaultValue',
    'Text': 'value',
    'Hint': 'placeholder',
    'HintText': 'placeholder',
    'Mode': 'mode',
    'Format': 'type',
    'MaxLength': 'maxLength',
    'ReadOnly': 'disabled',
    'Disabled': 'disabled'
  },

  'Button': {
    'Text': 'children',
    'DisplayMode': 'disabled',
    'Tooltip': 'title',
    'OnSelect': 'onClick'
  },

  'ComboBox': {
    'Default': 'defaultValue',
    'DefaultSelectedItems': 'defaultSelectedOptions',
    'Items': 'options',
    'SearchFields': 'searchable',
    'SelectMultiple': 'multiselect',
    'Placeholder': 'placeholder'
  },

  'DatePicker': {
    'DefaultDate': 'defaultValue',
    'SelectedDate': 'value',
    'StartYear': 'minDate',
    'EndYear': 'maxDate',
    'Format': 'formatDate'
  },

  'Text': {
    'Text': 'children',
    'Tooltip': 'title'
  },

  'Icon': {
    'Icon': 'iconName',
    'Tooltip': 'title'
  },

  'Image': {
    'Image': 'src',
    'ImagePosition': 'objectFit',
    'Tooltip': 'alt'
  },

  'GroupContainer': {
    // GroupContainers mostly use style props
  },

  'TabList': {
    'DefaultSelectedItems': 'defaultSelectedValue',
    'Items': 'tabs'
  },

  'Radio': {
    'Default': 'defaultValue',
    'Items': 'options',
    'Layout': 'layout'
  },

  'Checkbox': {
    'Default': 'defaultChecked',
    'Text': 'label'
  },

  'Toggle': {
    'Default': 'defaultChecked',
    'TextOn': 'labelOn',
    'TextOff': 'labelOff'
  }
};

/**
 * Get property mapping for a control type
 */
export function getPropertyMapping(controlType) {
  return controlPropertyMappings[controlType] || {};
}

/**
 * Transform Power App properties to React component props
 */
export function transformControlProps(controlType, powerAppProps) {
  const mapping = getPropertyMapping(controlType);
  const reactProps = {};

  for (const [paKey, reactKey] of Object.entries(mapping)) {
    if (powerAppProps[paKey] !== undefined) {
      reactProps[reactKey] = extractValue(powerAppProps[paKey]);
    }
  }

  return reactProps;
}

/**
 * Extract the actual value from a Power App property
 */
function extractValue(prop) {
  if (prop === null || prop === undefined) return undefined;

  // Handle formula objects
  if (typeof prop === 'object' && prop.isFormula) {
    return prop.staticValue;
  }

  // Handle formula strings
  if (typeof prop === 'string' && prop.startsWith('=')) {
    const formula = prop.substring(1);

    // Try to extract simple values
    const stringMatch = formula.match(/^"([^"]*)"$/);
    if (stringMatch) return stringMatch[1];

    const numberMatch = formula.match(/^(\d+(?:\.\d+)?)$/);
    if (numberMatch) return parseFloat(numberMatch[1]);

    if (formula === 'true') return true;
    if (formula === 'false') return false;

    // Return formula for complex cases
    return null;
  }

  return prop;
}

/**
 * Determine the layout type for a container
 */
export function getLayoutType(variant) {
  if (!variant) return 'manual';

  const variantLower = variant.toLowerCase();

  if (variantLower.includes('autolayout') || variantLower === 'autolayout') {
    return 'auto';
  }

  if (variantLower.includes('manuallayout') || variantLower === 'manuallayout') {
    return 'manual';
  }

  // Check for specific layout variants
  if (variantLower.includes('horizontal')) return 'auto-horizontal';
  if (variantLower.includes('vertical')) return 'auto-vertical';

  return 'auto'; // Default to auto for modern controls
}

/**
 * Check if a control is a container type
 */
export function isContainerControl(controlType) {
  const containerTypes = [
    'GroupContainer',
    'Container',
    'Gallery',
    'TabList',
    'Form',
    'EditForm',
    'DisplayForm',
    'Screen'
  ];

  return containerTypes.includes(controlType);
}

/**
 * Check if a control is an input type
 */
export function isInputControl(controlType) {
  const inputTypes = [
    'TextInput',
    'ComboBox',
    'DatePicker',
    'TimePicker',
    'Radio',
    'Checkbox',
    'Toggle',
    'Slider',
    'Rating'
  ];

  return inputTypes.includes(controlType);
}

export default {
  controlRegistry,
  getComponentType,
  getPropertyMapping,
  transformControlProps,
  getLayoutType,
  isContainerControl,
  isInputControl
};
