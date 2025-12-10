/**
 * Screen Renderer
 * Renders a Power App screen with all its controls
 */

import React from 'react';
import { DynamicControl } from './DynamicControl';
import { transformPropertiesToStyle } from '../mappers/propertyTransformer';

/**
 * ScreenRenderer - Renders a complete Power App screen
 */
export function ScreenRenderer({
  screen,
  devMode = false,
  onControlClick,
  width = '100%',
  height = '100vh'
}) {
  if (!screen) {
    return (
      <div style={{
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        color: '#666'
      }}>
        No screen data available
      </div>
    );
  }

  // Build screen styles
  const screenStyle = buildScreenStyle(screen, width, height, devMode);

  return (
    <div style={screenStyle} data-screen-name={screen.name}>
      {screen.children?.map((control, index) => (
        <DynamicControl
          key={control.name || index}
          control={control}
          parentLayout="manual" // Screens use manual layout by default
          devMode={devMode}
          onControlClick={onControlClick}
        />
      ))}

      {devMode && (
        <div style={{
          position: 'fixed',
          bottom: 10,
          left: 10,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          color: 'white',
          padding: '8px 12px',
          borderRadius: 4,
          fontSize: 12,
          fontFamily: 'monospace',
          zIndex: 1000
        }}>
          Screen: {screen.name} | Controls: {countControls(screen)}
        </div>
      )}
    </div>
  );
}

/**
 * Build screen-level styles
 */
function buildScreenStyle(screen, width, height, devMode) {
  const props = screen.properties || {};

  // Get base styles from properties
  const baseStyle = transformPropertiesToStyle(props);

  return {
    position: 'relative',
    width,
    height,
    overflow: 'auto',
    backgroundColor: baseStyle.backgroundColor || '#ffffff',
    ...baseStyle,
    // Ensure screen is a containing block for absolute children
    isolation: 'isolate'
  };
}

/**
 * Count total controls in a screen (recursive)
 */
function countControls(screenOrControl) {
  let count = 0;

  const countRecursive = (item) => {
    if (item.children && Array.isArray(item.children)) {
      count += item.children.length;
      item.children.forEach(countRecursive);
    }
  };

  countRecursive(screenOrControl);
  return count;
}

export default ScreenRenderer;
