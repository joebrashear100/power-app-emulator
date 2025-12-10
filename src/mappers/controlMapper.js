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
  'Dropdown': 'ComboBox',
  'ListBox': 'ComboBox',

  // Layout/Container Controls
  'GroupContainer': 'GroupContainer',
  'Container': 'Container',
  'Gallery': 'Gallery',
  'VerticalGallery': 'Gallery',
  'HorizontalGallery': 'Gallery',
  'FlexibleHeightGallery': 'Gallery',
  'TabList': 'TabList',
  'Form': 'Form',
  'EditForm': 'EditForm',
  'DisplayForm': 'DisplayForm',
  'Card': 'Container',
  'Section': 'Container',

  // Display Controls
  'Label': 'Text',
  'Icon': 'Icon',
  'Image': 'Image',
  'Header': 'Header',
  'HtmlViewer': 'HtmlViewer',
  'Rectangle': 'Rectangle',
  'Circle': 'Circle',
  'Line': 'Rectangle',
  'Triangle': 'Rectangle',

  // Data Controls
  'DataTable': 'DataTable',
  'Table': 'DataTable',

  // Chart Controls
  'PieChart': 'PieChart',
  'BarChart': 'BarChart',
  'ColumnChart': 'ColumnChart',
  'LineChart': 'LineChart',
  'Chart': 'ColumnChart',

  // Specialized Controls
  'InfoButton': 'InfoButton',
  'AddMedia': 'Image',
  'Media': 'Image',
  'Camera': 'Image',
  'Barcode': 'TextInput',
  'Microphone': 'Button',
  'Video': 'Image',
  'Audio': 'Button',
  'PdfViewer': 'HtmlViewer',
  'PowerBI': 'Image',
  'Map': 'Image',

  // Data field variants
  'TabListDataField': 'TabList',
  'RadioDataField': 'Radio',
  'ComboBoxDataField': 'ComboBox',
  'TextInputDataField': 'TextInput',
  'DatePickerDataField': 'DatePicker',
  'ToggleDataField': 'Toggle',
  'CheckboxDataField': 'Checkbox',
  'RatingDataField': 'Rating',
  'SliderDataField': 'Slider',

  // Modern Controls (v2)
  'Button_v2': 'Button',
  'Text_v2': 'Text',
  'TextInput_v2': 'TextInput',
  'ComboBox_v2': 'ComboBox',
  'DatePicker_v2': 'DatePicker',
  'Slider_v2': 'Slider',
  'Toggle_v2': 'Toggle',
  'Checkbox_v2': 'Checkbox',
  'Radio_v2': 'Radio',
  'Rating_v2': 'Rating',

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
  },

  'Slider': {
    'Default': 'defaultValue',
    'Value': 'value',
    'Min': 'min',
    'Max': 'max',
    'ShowValue': 'showValue',
    'Disabled': 'disabled'
  },

  'Rating': {
    'Default': 'defaultValue',
    'Value': 'value',
    'Max': 'max',
    'Size': 'size',
    'Disabled': 'disabled'
  },

  'Gallery': {
    'Items': 'items',
    'TemplateSize': 'templateSize',
    'TemplatePadding': 'templatePadding',
    'TemplateFill': 'templateFill',
    'ShowScrollbar': 'showScrollbar',
    'Layout': 'layout',
    'WrapCount': 'wrapCount',
    'DelayItemLoading': 'delayItemLoading'
  },

  'Form': {
    'DataSource': 'dataSource',
    'Item': 'item',
    'Mode': 'mode',
    'Columns': 'columns',
    'LabelPosition': 'labelPosition',
    'ShowLabels': 'showLabels',
    'Valid': 'valid',
    'Unsaved': 'unsaved',
    'Error': 'error'
  },

  'DataTable': {
    'Items': 'items',
    'Columns': 'columns',
    'ShowHeader': 'showHeader',
    'HeaderHeight': 'headerHeight',
    'RowHeight': 'rowHeight',
    'AlternateRowColor': 'alternateRowColor',
    'SelectionMode': 'selectionMode',
    'ShowBorder': 'showBorder',
    'NoDataMessage': 'noDataMessage'
  },

  'PieChart': {
    'Items': 'items',
    'ShowLegend': 'showLegend',
    'LegendPosition': 'legendPosition',
    'ShowLabels': 'showLabels',
    'ShowValues': 'showValues',
    'Title': 'title',
    'ColorSet': 'colorSet'
  },

  'BarChart': {
    'Items': 'items',
    'ShowLegend': 'showLegend',
    'LegendPosition': 'legendPosition',
    'ShowLabels': 'showLabels',
    'ShowValues': 'showValues',
    'Title': 'title',
    'ColorSet': 'colorSet'
  },

  'ColumnChart': {
    'Items': 'items',
    'ShowLegend': 'showLegend',
    'LegendPosition': 'legendPosition',
    'ShowLabels': 'showLabels',
    'ShowValues': 'showValues',
    'Title': 'title',
    'ColorSet': 'colorSet'
  },

  'LineChart': {
    'Items': 'items',
    'ShowLegend': 'showLegend',
    'LegendPosition': 'legendPosition',
    'ShowLabels': 'showLabels',
    'ShowValues': 'showValues',
    'Title': 'title',
    'ColorSet': 'colorSet'
  },

  'TimePicker': {
    'DefaultTime': 'defaultValue',
    'SelectedTime': 'value',
    'Format': 'format',
    'HintText': 'placeholder',
    'Disabled': 'disabled'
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
    'VerticalGallery',
    'HorizontalGallery',
    'FlexibleHeightGallery',
    'TabList',
    'Form',
    'EditForm',
    'DisplayForm',
    'Screen',
    'Card',
    'Section',
    'Header'
  ];

  return containerTypes.includes(controlType);
}

/**
 * Check if a control is an input type
 */
export function isInputControl(controlType) {
  const inputTypes = [
    'TextInput',
    'TextInput_v2',
    'ComboBox',
    'ComboBox_v2',
    'Dropdown',
    'ListBox',
    'DatePicker',
    'DatePicker_v2',
    'TimePicker',
    'Radio',
    'Radio_v2',
    'Checkbox',
    'Checkbox_v2',
    'Toggle',
    'Toggle_v2',
    'Slider',
    'Slider_v2',
    'Rating',
    'Rating_v2'
  ];

  return inputTypes.includes(controlType);
}

/**
 * Check if a control is a data display type
 */
export function isDataControl(controlType) {
  const dataTypes = [
    'DataTable',
    'Table',
    'Gallery',
    'VerticalGallery',
    'HorizontalGallery',
    'FlexibleHeightGallery'
  ];

  return dataTypes.includes(controlType);
}

/**
 * Check if a control is a chart type
 */
export function isChartControl(controlType) {
  const chartTypes = [
    'PieChart',
    'BarChart',
    'ColumnChart',
    'LineChart',
    'Chart'
  ];

  return chartTypes.includes(controlType);
}

export default {
  controlRegistry,
  getComponentType,
  getPropertyMapping,
  transformControlProps,
  getLayoutType,
  isContainerControl,
  isInputControl,
  isDataControl,
  isChartControl
};
