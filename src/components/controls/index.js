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
  TextInput: TextInputControl,
  Button: ButtonControl,
  ComboBox: ComboBoxControl,
  DatePicker: DatePickerControl,
  Text: TextControl,
  Radio: RadioControl,
  Checkbox: CheckboxControl,
  Toggle: ToggleControl,
  Icon: IconControl,
  Image: ImageControl,
  Header: HeaderControl,
  TabList: TabListControl,
  GroupContainer: GroupContainerControl,
  Container: GroupContainerControl,
  Rectangle: RectangleControl,
  Circle: RectangleControl,
  HtmlViewer: HtmlViewerControl,
  InfoButton: InfoButtonControl,
  Unknown: UnknownControl,

  // Data field variants (same as base controls)
  TextInputDataField: TextInputControl,
  ComboBoxDataField: ComboBoxControl,
  DatePickerDataField: DatePickerControl,
  RadioDataField: RadioControl,
  TabListDataField: TabListControl
};

export default ControlComponents;
