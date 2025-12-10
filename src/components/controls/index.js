/**
 * Fluent UI Control Components for Power App Emulator
 * Maps Power App control types to Fluent UI v9 components
 */

import React from 'react';
import {
  Input,
  Button as FluentButton,
  Combobox,
  Option,
  RadioGroup,
  Radio,
  Checkbox,
  Switch,
  Text as FluentText,
  TabList as FluentTabList,
  Tab
} from '@fluentui/react-components';
import {
  CalendarRegular,
  PersonRegular,
  SettingsRegular,
  HomeRegular,
  AddRegular,
  DeleteRegular,
  EditRegular,
  SearchRegular,
  CheckmarkRegular,
  DismissRegular,
  ChevronRightRegular,
  ChevronDownRegular,
  InfoRegular,
  WarningRegular,
  ErrorCircleRegular
} from '@fluentui/react-icons';

import { getPropertyValue } from '../../mappers/propertyTransformer';

// Icon mapping from Power App icon names to Fluent UI icons
const iconMap = {
  'Icon.Add': AddRegular,
  'Icon.Cancel': DismissRegular,
  'Icon.Check': CheckmarkRegular,
  'Icon.ChevronRight': ChevronRightRegular,
  'Icon.ChevronDown': ChevronDownRegular,
  'Icon.Delete': DeleteRegular,
  'Icon.Edit': EditRegular,
  'Icon.Home': HomeRegular,
  'Icon.Information': InfoRegular,
  'Icon.Person': PersonRegular,
  'Icon.Search': SearchRegular,
  'Icon.Settings': SettingsRegular,
  'Icon.Warning': WarningRegular,
  'Icon.Error': ErrorCircleRegular,
  'Icon.Calendar': CalendarRegular
};

/**
 * TextInput Control
 */
export function TextInputControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const placeholder = getPropertyValue(props.HintText) || getPropertyValue(props.Hint) || '';
  const defaultValue = getPropertyValue(props.Default) || '';
  const disabled = getPropertyValue(props.Disabled) || getPropertyValue(props.ReadOnly) || false;

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Input
        placeholder={placeholder}
        defaultValue={defaultValue}
        disabled={disabled}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

/**
 * Button Control
 */
export function ButtonControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const text = getPropertyValue(props.Text) || 'Button';
  const disabled = getPropertyValue(props.DisplayMode) === 'Disabled' || getPropertyValue(props.Disabled);

  // Get colors from properties
  const fill = style.backgroundColor;
  const color = style.color || 'white';

  return (
    <div
      style={{ ...style, backgroundColor: 'transparent' }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <FluentButton
        appearance="primary"
        disabled={disabled}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: fill,
          color: color,
          borderRadius: style.borderRadius
        }}
      >
        {text}
      </FluentButton>
    </div>
  );
}

/**
 * ComboBox Control
 */
export function ComboBoxControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const placeholder = getPropertyValue(props.InputTextPlaceholder) || getPropertyValue(props.Placeholder) || 'Select an option';

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Combobox
        placeholder={placeholder}
        style={{ width: '100%' }}
      >
        <Option value="option1">Option 1</Option>
        <Option value="option2">Option 2</Option>
        <Option value="option3">Option 3</Option>
      </Combobox>
    </div>
  );
}

/**
 * DatePicker Control
 */
export function DatePickerControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const placeholder = getPropertyValue(props.HintText) || 'Select a date';

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Input
        type="date"
        placeholder={placeholder}
        style={{ width: '100%' }}
        contentBefore={<CalendarRegular />}
      />
    </div>
  );
}

/**
 * Text/Label Control
 */
export function TextControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const text = getPropertyValue(props.Text) || '';

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center'
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <FluentText style={{ color: style.color }}>{text}</FluentText>
    </div>
  );
}

/**
 * Radio Control
 */
export function RadioControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const layout = getPropertyValue(props.Layout) || 'Vertical';

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <RadioGroup layout={layout.toLowerCase() === 'horizontal' ? 'horizontal' : 'vertical'}>
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
        <Radio value="option3" label="Option 3" />
      </RadioGroup>
    </div>
  );
}

/**
 * Checkbox Control
 */
export function CheckboxControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const text = getPropertyValue(props.Text) || '';
  const defaultChecked = getPropertyValue(props.Default) || false;

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Checkbox label={text} defaultChecked={defaultChecked} />
    </div>
  );
}

/**
 * Toggle Control
 */
export function ToggleControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const defaultChecked = getPropertyValue(props.Default) || false;

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

/**
 * Icon Control
 */
export function IconControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const iconName = getPropertyValue(props.Icon) || 'Icon.Information';
  const IconComponent = iconMap[iconName] || InfoRegular;

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <IconComponent style={{ color: style.color, fontSize: style.fontSize || 24 }} />
    </div>
  );
}

/**
 * Image Control
 */
export function ImageControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const src = getPropertyValue(props.Image) || '';

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      {src ? (
        <img
          src={src}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain'
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#888'
          }}
        >
          [Image]
        </div>
      )}
    </div>
  );
}

/**
 * Header Control
 */
export function HeaderControl({ control, style, devMode, onControlClick, children }) {
  const props = control.properties || {};

  return (
    <header
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px'
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      {children}
    </header>
  );
}

/**
 * TabList Control
 */
export function TabListControl({ control, style, devMode, onControlClick, children }) {
  const props = control.properties || {};

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <FluentTabList>
        {children || (
          <>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2">Tab 2</Tab>
            <Tab value="tab3">Tab 3</Tab>
          </>
        )}
      </FluentTabList>
    </div>
  );
}

/**
 * GroupContainer Control
 */
export function GroupContainerControl({ control, style, devMode, onControlClick, children }) {
  return (
    <div
      style={style}
      onClick={devMode ? (e) => {
        e.stopPropagation();
        onControlClick?.(control);
      } : undefined}
      data-control-name={control.name}
    >
      {children}
    </div>
  );
}

/**
 * Rectangle Control
 */
export function RectangleControl({ control, style, devMode, onControlClick }) {
  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    />
  );
}

/**
 * HtmlViewer Control
 */
export function HtmlViewerControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const html = getPropertyValue(props.HtmlText) || '';

  return (
    <div
      style={{
        ...style,
        overflow: 'auto'
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * InfoButton Control
 */
export function InfoButtonControl({ control, style, devMode, onControlClick }) {
  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <InfoRegular style={{ fontSize: 20, color: style.color || '#0078d4' }} />
    </div>
  );
}

/**
 * Gallery Control - Repeating data container
 * Renders a template for each item in a data source
 */
export function GalleryControl({ control, style, devMode, onControlClick, children }) {
  const props = control.properties || {};

  // Gallery layout configuration
  const templateSize = getPropertyValue(props.TemplateSize) || 100;
  const templatePadding = getPropertyValue(props.TemplatePadding) || 0;
  const templateFill = getPropertyValue(props.TemplateFill);
  const showScrollbar = getPropertyValue(props.ShowScrollbar) !== false;
  const layout = getPropertyValue(props.Layout) || 'Vertical'; // Vertical, Horizontal, Table
  const wrapCount = getPropertyValue(props.WrapCount) || 1;
  const delayItemLoading = getPropertyValue(props.DelayItemLoading) || false;

  // Determine flex direction based on layout
  const isHorizontal = layout === 'Horizontal' || layout === 'HorizontalGallery';
  const isTable = layout === 'Table';

  // Generate mock items if no real data (for preview purposes)
  const itemCount = getPropertyValue(props.ItemCount) || 3;
  const mockItems = Array.from({ length: itemCount }, (_, i) => ({ index: i + 1 }));

  // Gallery item wrapper style
  const itemStyle = {
    flex: isHorizontal ? '0 0 auto' : '0 0 auto',
    width: isHorizontal ? `${templateSize}px` : '100%',
    height: isHorizontal ? '100%' : `${templateSize}px`,
    padding: templatePadding,
    backgroundColor: templateFill ? templateFill : undefined,
    boxSizing: 'border-box',
    position: 'relative',
    borderBottom: !isHorizontal && !isTable ? '1px solid rgba(0,0,0,0.1)' : undefined,
    borderRight: isHorizontal ? '1px solid rgba(0,0,0,0.1)' : undefined,
  };

  // Container style for grid/table layout
  const containerStyle = {
    ...style,
    display: isTable ? 'grid' : 'flex',
    flexDirection: isHorizontal ? 'row' : 'column',
    gridTemplateColumns: isTable ? `repeat(${wrapCount}, 1fr)` : undefined,
    overflow: showScrollbar ? 'auto' : 'hidden',
    position: 'relative',
  };

  return (
    <div
      style={containerStyle}
      onClick={devMode ? (e) => {
        e.stopPropagation();
        onControlClick?.(control);
      } : undefined}
      data-control-name={control.name}
    >
      {mockItems.map((item, index) => (
        <div key={index} style={itemStyle} data-gallery-index={index}>
          {/* Clone children for each gallery item with ThisItem context */}
          {children ? (
            React.Children.map(children, (child) =>
              child ? React.cloneElement(child, {
                galleryItem: item,
                galleryIndex: index,
              }) : null
            )
          ) : (
            // Placeholder when no template is defined
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#666',
              fontSize: 12,
            }}>
              Item {index + 1}
            </div>
          )}
        </div>
      ))}
      {/* Empty state indicator */}
      {mockItems.length === 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: '#999',
          fontStyle: 'italic'
        }}>
          No items
        </div>
      )}
    </div>
  );
}

/**
 * Form Control - Data entry form with fields
 * Supports EditForm and DisplayForm modes
 */
export function FormControl({ control, style, devMode, onControlClick, children }) {
  const props = control.properties || {};

  // Form configuration
  const mode = control.type === 'DisplayForm' ? 'View' : (getPropertyValue(props.Mode) || 'Edit');
  const columns = getPropertyValue(props.Columns) || 1;
  const dataSource = getPropertyValue(props.DataSource);
  const item = getPropertyValue(props.Item);
  const labelPosition = getPropertyValue(props.LabelPosition) || 'Top'; // Top, Left
  const showLabels = getPropertyValue(props.ShowLabels) !== false;

  // Validation states
  const valid = getPropertyValue(props.Valid) !== false;
  const unsavedChanges = getPropertyValue(props.Unsaved) || false;
  const errorMessage = getPropertyValue(props.Error);

  const formStyle = {
    ...style,
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: '16px',
    padding: style.padding || '16px',
    position: 'relative',
    overflow: 'auto',
  };

  // Form state indicator
  const stateIndicatorStyle = {
    position: 'absolute',
    top: 4,
    right: 4,
    padding: '2px 6px',
    borderRadius: 3,
    fontSize: 10,
    fontWeight: 600,
  };

  return (
    <div
      style={formStyle}
      onClick={devMode ? (e) => {
        e.stopPropagation();
        onControlClick?.(control);
      } : undefined}
      data-control-name={control.name}
      data-form-mode={mode}
      data-form-valid={valid}
    >
      {/* Form state indicators */}
      {devMode && (
        <>
          {!valid && (
            <div style={{ ...stateIndicatorStyle, backgroundColor: '#fde7e9', color: '#a80000' }}>
              Invalid
            </div>
          )}
          {unsavedChanges && valid && (
            <div style={{ ...stateIndicatorStyle, backgroundColor: '#fff4ce', color: '#886000' }}>
              Unsaved
            </div>
          )}
          {mode === 'View' && (
            <div style={{ ...stateIndicatorStyle, top: valid ? 4 : 24, backgroundColor: '#e6f4ff', color: '#0078d4' }}>
              View Mode
            </div>
          )}
        </>
      )}

      {/* Error message display */}
      {errorMessage && (
        <div style={{
          gridColumn: '1 / -1',
          padding: '8px 12px',
          backgroundColor: '#fde7e9',
          color: '#a80000',
          borderRadius: 4,
          fontSize: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <ErrorCircleRegular style={{ fontSize: 16 }} />
          {errorMessage}
        </div>
      )}

      {/* Render form fields */}
      {children || (
        // Placeholder fields when no children defined
        <>
          <FormFieldPlaceholder label="Field 1" mode={mode} labelPosition={labelPosition} />
          <FormFieldPlaceholder label="Field 2" mode={mode} labelPosition={labelPosition} />
          <FormFieldPlaceholder label="Field 3" mode={mode} labelPosition={labelPosition} />
        </>
      )}
    </div>
  );
}

/**
 * Form Field Placeholder - Shows when no fields are defined
 */
function FormFieldPlaceholder({ label, mode, labelPosition }) {
  const isViewMode = mode === 'View';
  const isTopLabel = labelPosition === 'Top';

  return (
    <div style={{
      display: 'flex',
      flexDirection: isTopLabel ? 'column' : 'row',
      gap: isTopLabel ? 4 : 12,
      alignItems: isTopLabel ? 'stretch' : 'center',
    }}>
      <label style={{
        fontSize: 12,
        fontWeight: 600,
        color: '#323130',
        minWidth: isTopLabel ? 'auto' : 120,
      }}>
        {label}
      </label>
      {isViewMode ? (
        <span style={{ fontSize: 14, color: '#605e5c' }}>Value</span>
      ) : (
        <input
          type="text"
          placeholder="Enter value"
          style={{
            flex: 1,
            padding: '6px 8px',
            border: '1px solid #8a8886',
            borderRadius: 2,
            fontSize: 14,
          }}
        />
      )}
    </div>
  );
}

/**
 * DataTable Control - Tabular data display with columns
 */
export function DataTableControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};

  // DataTable configuration
  const showHeader = getPropertyValue(props.ShowHeader) !== false;
  const headerHeight = getPropertyValue(props.HeaderHeight) || 40;
  const rowHeight = getPropertyValue(props.RowHeight) || 36;
  const alternateRowColor = getPropertyValue(props.AlternateRowColor);
  const selectionMode = getPropertyValue(props.SelectionMode) || 'Single'; // None, Single, Multiple
  const showBorder = getPropertyValue(props.ShowBorder) !== false;
  const noDataMessage = getPropertyValue(props.NoDataMessage) || 'No data available';

  // Extract columns from properties or children
  const columnsData = getPropertyValue(props.Columns) || [];

  // Generate mock columns and data for preview
  const mockColumns = [
    { header: 'Column 1', field: 'col1', width: 150 },
    { header: 'Column 2', field: 'col2', width: 150 },
    { header: 'Column 3', field: 'col3', width: 150 },
  ];

  const mockData = [
    { col1: 'Value 1A', col2: 'Value 1B', col3: 'Value 1C' },
    { col1: 'Value 2A', col2: 'Value 2B', col3: 'Value 2C' },
    { col1: 'Value 3A', col2: 'Value 3B', col3: 'Value 3C' },
  ];

  const columns = columnsData.length > 0 ? columnsData : mockColumns;
  const data = mockData;

  const tableStyle = {
    ...style,
    display: 'flex',
    flexDirection: 'column',
    border: showBorder ? '1px solid #edebe9' : 'none',
    borderRadius: style.borderRadius || 2,
    overflow: 'hidden',
  };

  const headerStyle = {
    display: 'flex',
    height: `${headerHeight}px`,
    backgroundColor: '#f3f2f1',
    borderBottom: '1px solid #edebe9',
    fontWeight: 600,
    fontSize: 13,
  };

  const rowStyle = (index) => ({
    display: 'flex',
    height: `${rowHeight}px`,
    alignItems: 'center',
    backgroundColor: alternateRowColor && index % 2 === 1 ? alternateRowColor : 'transparent',
    borderBottom: '1px solid #edebe9',
    cursor: selectionMode !== 'None' ? 'pointer' : 'default',
    transition: 'background-color 0.1s',
  });

  const cellStyle = (width) => ({
    flex: width ? `0 0 ${width}px` : '1 1 0',
    padding: '0 12px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 13,
  });

  return (
    <div
      style={tableStyle}
      onClick={devMode ? (e) => {
        e.stopPropagation();
        onControlClick?.(control);
      } : undefined}
      data-control-name={control.name}
    >
      {/* Header Row */}
      {showHeader && (
        <div style={headerStyle}>
          {columns.map((col, i) => (
            <div key={i} style={cellStyle(col.width)}>
              {col.header || col.field}
            </div>
          ))}
        </div>
      )}

      {/* Data Rows */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {data.length > 0 ? (
          data.map((row, rowIndex) => (
            <div
              key={rowIndex}
              style={rowStyle(rowIndex)}
              onMouseEnter={(e) => {
                if (selectionMode !== 'None') {
                  e.currentTarget.style.backgroundColor = '#f3f2f1';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  alternateRowColor && rowIndex % 2 === 1 ? alternateRowColor : 'transparent';
              }}
            >
              {columns.map((col, colIndex) => (
                <div key={colIndex} style={cellStyle(col.width)}>
                  {row[col.field] || ''}
                </div>
              ))}
            </div>
          ))
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            minHeight: 80,
            color: '#605e5c',
            fontStyle: 'italic',
          }}>
            {noDataMessage}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Slider Control
 */
export function SliderControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const min = getPropertyValue(props.Min) || 0;
  const max = getPropertyValue(props.Max) || 100;
  const defaultValue = getPropertyValue(props.Default) || Math.round((min + max) / 2);
  const showValue = getPropertyValue(props.ShowValue) !== false;
  const disabled = getPropertyValue(props.Disabled) || false;

  const [value, setValue] = React.useState(defaultValue);

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        disabled={disabled}
        style={{
          flex: 1,
          height: 4,
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      />
      {showValue && (
        <span style={{
          minWidth: 40,
          textAlign: 'right',
          fontSize: 14,
          color: style.color || '#323130',
        }}>
          {value}
        </span>
      )}
    </div>
  );
}

/**
 * Rating Control
 */
export function RatingControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const max = getPropertyValue(props.Max) || 5;
  const defaultValue = getPropertyValue(props.Default) || 0;
  const disabled = getPropertyValue(props.Disabled) || false;
  const starSize = getPropertyValue(props.Size) || 24;

  const [value, setValue] = React.useState(defaultValue);

  const handleClick = (index) => {
    if (!disabled && !devMode) {
      setValue(index + 1);
    }
  };

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          onClick={() => handleClick(i)}
          style={{
            fontSize: starSize,
            cursor: disabled || devMode ? 'default' : 'pointer',
            color: i < value ? '#ffc83d' : '#c8c6c4',
            transition: 'color 0.15s',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

/**
 * TimePicker Control
 */
export function TimePickerControl({ control, style, devMode, onControlClick }) {
  const props = control.properties || {};
  const placeholder = getPropertyValue(props.HintText) || 'Select time';
  const disabled = getPropertyValue(props.Disabled) || false;
  const format = getPropertyValue(props.Format) || '24h';

  return (
    <div
      style={style}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    >
      <Input
        type="time"
        placeholder={placeholder}
        disabled={disabled}
        style={{ width: '100%' }}
      />
    </div>
  );
}

/**
 * Circle Control - Shape control for circles/ellipses
 */
export function CircleControl({ control, style, devMode, onControlClick }) {
  return (
    <div
      style={{
        ...style,
        borderRadius: '50%',
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
    />
  );
}

/**
 * Base Chart Component - Common chart rendering logic
 */
function BaseChart({ type, control, style, devMode, onControlClick }) {
  const props = control.properties || {};

  // Chart configuration
  const showLegend = getPropertyValue(props.ShowLegend) !== false;
  const legendPosition = getPropertyValue(props.LegendPosition) || 'Bottom';
  const showLabels = getPropertyValue(props.ShowLabels) !== false;
  const showValues = getPropertyValue(props.ShowValues) || false;
  const title = getPropertyValue(props.Title) || '';
  const colorSet = getPropertyValue(props.ColorSet) || 'Default';

  // Default colors for chart segments/bars
  const colors = [
    '#0078d4', '#00bcf2', '#bad80a', '#ffb900',
    '#e81123', '#5c2d91', '#00b294', '#ff8c00'
  ];

  // Mock data for preview
  const mockData = [
    { label: 'Category A', value: 35 },
    { label: 'Category B', value: 25 },
    { label: 'Category C', value: 20 },
    { label: 'Category D', value: 15 },
    { label: 'Category E', value: 5 },
  ];

  const containerStyle = {
    ...style,
    display: 'flex',
    flexDirection: 'column',
    padding: 16,
    position: 'relative',
  };

  const chartAreaStyle = {
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: type === 'Pie' ? 0 : 8,
    minHeight: 0,
    position: 'relative',
  };

  const legendStyle = {
    display: showLegend ? 'flex' : 'none',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '8px 16px',
    paddingTop: legendPosition === 'Bottom' ? 12 : 0,
    paddingBottom: legendPosition === 'Top' ? 12 : 0,
    fontSize: 11,
  };

  // Calculate totals for percentage-based charts
  const total = mockData.reduce((sum, d) => sum + d.value, 0);
  const maxValue = Math.max(...mockData.map(d => d.value));

  return (
    <div
      style={containerStyle}
      onClick={devMode ? (e) => {
        e.stopPropagation();
        onControlClick?.(control);
      } : undefined}
      data-control-name={control.name}
    >
      {/* Chart Title */}
      {title && (
        <div style={{
          textAlign: 'center',
          fontWeight: 600,
          fontSize: 14,
          marginBottom: 8,
          color: '#323130',
        }}>
          {title}
        </div>
      )}

      {/* Legend (Top) */}
      {legendPosition === 'Top' && (
        <div style={legendStyle}>
          {mockData.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: type === 'Pie' ? '50%' : 2,
                backgroundColor: colors[i % colors.length],
              }} />
              <span style={{ color: '#605e5c' }}>{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Chart Area */}
      <div style={chartAreaStyle}>
        {type === 'Pie' && <PieChartSvg data={mockData} colors={colors} showLabels={showLabels} />}
        {type === 'Bar' && <BarChartBars data={mockData} colors={colors} maxValue={maxValue} showLabels={showLabels} showValues={showValues} />}
        {type === 'Line' && <LineChartSvg data={mockData} color={colors[0]} maxValue={maxValue} showLabels={showLabels} showValues={showValues} />}
        {type === 'Column' && <ColumnChartBars data={mockData} colors={colors} maxValue={maxValue} showLabels={showLabels} showValues={showValues} />}
      </div>

      {/* Legend (Bottom) */}
      {legendPosition === 'Bottom' && (
        <div style={legendStyle}>
          {mockData.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: type === 'Pie' ? '50%' : 2,
                backgroundColor: colors[i % colors.length],
              }} />
              <span style={{ color: '#605e5c' }}>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Pie Chart SVG Rendering
 */
function PieChartSvg({ data, colors, showLabels }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const size = 150;
  const radius = size / 2 - 10;
  const center = size / 2;

  let currentAngle = -90; // Start from top

  const slices = data.map((item, i) => {
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    // Convert to radians
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    // Calculate arc points
    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    const pathD = angle >= 360
      ? `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center - 0.01} ${center - radius} Z`
      : `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    // Calculate label position (midpoint of arc)
    const midAngle = ((startAngle + endAngle) / 2) * Math.PI / 180;
    const labelRadius = radius * 0.7;
    const labelX = center + labelRadius * Math.cos(midAngle);
    const labelY = center + labelRadius * Math.sin(midAngle);

    return {
      path: pathD,
      color: colors[i % colors.length],
      label: item.label,
      value: item.value,
      percentage: Math.round((item.value / total) * 100),
      labelX,
      labelY,
    };
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices.map((slice, i) => (
        <g key={i}>
          <path
            d={slice.path}
            fill={slice.color}
            stroke="white"
            strokeWidth="2"
            style={{ transition: 'opacity 0.2s' }}
          />
          {showLabels && slice.percentage >= 5 && (
            <text
              x={slice.labelX}
              y={slice.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="11"
              fontWeight="600"
            >
              {slice.percentage}%
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Bar Chart Horizontal Bars
 */
function BarChartBars({ data, colors, maxValue, showLabels, showValues }) {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {data.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {showLabels && (
            <div style={{ width: 80, fontSize: 11, color: '#605e5c', textAlign: 'right' }}>
              {item.label}
            </div>
          )}
          <div style={{ flex: 1, height: 20, backgroundColor: '#f3f2f1', borderRadius: 2, overflow: 'hidden' }}>
            <div
              style={{
                width: `${(item.value / maxValue) * 100}%`,
                height: '100%',
                backgroundColor: colors[i % colors.length],
                borderRadius: 2,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          {showValues && (
            <div style={{ minWidth: 30, fontSize: 11, color: '#323130' }}>
              {item.value}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Column Chart Vertical Bars
 */
function ColumnChartBars({ data, colors, maxValue, showLabels, showValues }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-around',
      gap: 4,
      paddingBottom: showLabels ? 24 : 0,
      position: 'relative',
    }}>
      {data.map((item, i) => (
        <div key={i} style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flex: '1 1 0',
          minWidth: 0,
          height: '100%',
          justifyContent: 'flex-end',
        }}>
          {showValues && (
            <div style={{ fontSize: 10, color: '#323130', marginBottom: 4 }}>
              {item.value}
            </div>
          )}
          <div
            style={{
              width: '80%',
              maxWidth: 40,
              height: `${(item.value / maxValue) * 100}%`,
              minHeight: 4,
              backgroundColor: colors[i % colors.length],
              borderRadius: '2px 2px 0 0',
              transition: 'height 0.3s ease',
            }}
          />
          {showLabels && (
            <div style={{
              position: 'absolute',
              bottom: 0,
              fontSize: 10,
              color: '#605e5c',
              transform: 'rotate(-45deg)',
              transformOrigin: 'top left',
              whiteSpace: 'nowrap',
            }}>
              {item.label}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Line Chart SVG Rendering
 */
function LineChartSvg({ data, color, maxValue, showLabels, showValues }) {
  const width = 200;
  const height = 120;
  const padding = { top: 20, right: 10, bottom: showLabels ? 30 : 10, left: 10 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Calculate points
  const points = data.map((item, i) => ({
    x: padding.left + (i / (data.length - 1)) * chartWidth,
    y: padding.top + chartHeight - (item.value / maxValue) * chartHeight,
    label: item.label,
    value: item.value,
  }));

  // Create path string
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Create area path (fill under the line)
  const areaD = `${pathD} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${points[0].x} ${padding.top + chartHeight} Z`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
        <line
          key={i}
          x1={padding.left}
          y1={padding.top + chartHeight * (1 - ratio)}
          x2={width - padding.right}
          y2={padding.top + chartHeight * (1 - ratio)}
          stroke="#edebe9"
          strokeWidth="1"
        />
      ))}

      {/* Area fill */}
      <path d={areaD} fill={color} opacity="0.1" />

      {/* Line */}
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Points and labels */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill={color} />
          <circle cx={p.x} cy={p.y} r="6" fill={color} opacity="0.3" />
          {showValues && (
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              fontSize="9"
              fill="#323130"
            >
              {p.value}
            </text>
          )}
          {showLabels && (
            <text
              x={p.x}
              y={height - 5}
              textAnchor="middle"
              fontSize="9"
              fill="#605e5c"
            >
              {p.label.substring(0, 3)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Pie Chart Control
 */
export function PieChartControl(props) {
  return <BaseChart type="Pie" {...props} />;
}

/**
 * Bar Chart Control (Horizontal)
 */
export function BarChartControl(props) {
  return <BaseChart type="Bar" {...props} />;
}

/**
 * Column Chart Control (Vertical Bars)
 */
export function ColumnChartControl(props) {
  return <BaseChart type="Column" {...props} />;
}

/**
 * Line Chart Control
 */
export function LineChartControl(props) {
  return <BaseChart type="Line" {...props} />;
}

/**
 * Unknown Control - fallback for unmapped controls
 */
export function UnknownControl({ control, style, devMode, onControlClick, children }) {
  return (
    <div
      style={{
        ...style,
        border: devMode ? '1px dashed #ff6600' : 'none',
        backgroundColor: devMode ? 'rgba(255, 102, 0, 0.1)' : style.backgroundColor
      }}
      onClick={devMode ? () => onControlClick?.(control) : undefined}
      data-control-name={control.name}
      title={`Unknown control: ${control.type}`}
    >
      {devMode && (
        <div style={{ fontSize: 10, color: '#ff6600', padding: 2 }}>
          {control.type}
        </div>
      )}
      {children}
    </div>
  );
}

// Export control mapping
export const ControlComponents = {
  // Input Controls
  TextInput: TextInputControl,
  Button: ButtonControl,
  ComboBox: ComboBoxControl,
  DatePicker: DatePickerControl,
  TimePicker: TimePickerControl,
  Text: TextControl,
  Radio: RadioControl,
  Checkbox: CheckboxControl,
  Toggle: ToggleControl,
  Slider: SliderControl,
  Rating: RatingControl,

  // Layout/Container Controls
  GroupContainer: GroupContainerControl,
  Container: GroupContainerControl,
  Gallery: GalleryControl,
  Form: FormControl,
  EditForm: FormControl,
  DisplayForm: FormControl,
  Header: HeaderControl,
  TabList: TabListControl,

  // Display Controls
  Icon: IconControl,
  Image: ImageControl,
  Rectangle: RectangleControl,
  Circle: CircleControl,
  HtmlViewer: HtmlViewerControl,
  InfoButton: InfoButtonControl,

  // Data Controls
  DataTable: DataTableControl,

  // Chart Controls
  PieChart: PieChartControl,
  BarChart: BarChartControl,
  ColumnChart: ColumnChartControl,
  LineChart: LineChartControl,

  // Fallback
  Unknown: UnknownControl,

  // Data field variants (same as base controls)
  TextInputDataField: TextInputControl,
  ComboBoxDataField: ComboBoxControl,
  DatePickerDataField: DatePickerControl,
  RadioDataField: RadioControl,
  TabListDataField: TabListControl
};

export default ControlComponents;
