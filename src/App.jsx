/**
 * Power App Emulator - Main Application
 * Upload any .msapp file and render it locally
 */

import React, { useState, useCallback } from 'react';
import {
  Button,
  Card,
  Text,
  Title1,
  Title3,
  Body1,
  Switch,
  Spinner,
  MessageBar,
  MessageBarBody,
  tokens
} from '@fluentui/react-components';
import {
  DocumentRegular,
  ArrowUploadRegular,
  PlayRegular,
  CodeRegular,
  EyeRegular,
  NavigationRegular
} from '@fluentui/react-icons';

import { MsappParser } from './parsers/msappParser';
import { ScreenRenderer } from './renderers/ScreenRenderer';

function App() {
  const [appData, setAppData] = useState(null);
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [devMode, setDevMode] = useState(false);
  const [selectedControl, setSelectedControl] = useState(null);
  const [showInspector, setShowInspector] = useState(true);

  /**
   * Handle file upload
   */
  const handleFileUpload = useCallback(async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.name.endsWith('.msapp')) {
      setError('Please upload a .msapp file');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const parser = new MsappParser();
      const data = await parser.parse(file);

      console.log('Parsed app data:', data);
      setAppData(data);
      setCurrentScreenIndex(0);
      setSelectedControl(null);
    } catch (err) {
      console.error('Failed to parse file:', err);
      setError(`Failed to parse file: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Handle control click in dev mode
   */
  const handleControlClick = useCallback((control) => {
    setSelectedControl(control);
  }, []);

  /**
   * Get current screen data
   */
  const currentScreen = appData?.screenNames?.[currentScreenIndex]
    ? appData.screens[appData.screenNames[currentScreenIndex]]
    : null;

  // Upload screen
  if (!appData) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        gap: 24
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16
        }}>
          <PlayRegular style={{ fontSize: 64, color: tokens.colorBrandForeground1 }} />
          <Title1>Power App Emulator</Title1>
          <Body1 style={{ color: tokens.colorNeutralForeground2, textAlign: 'center', maxWidth: 400 }}>
            Upload any Power App solution file (.msapp) to render it locally.
            No cloud connection required.
          </Body1>
        </div>

        <Card style={{ padding: 32, maxWidth: 500, width: '90%' }}>
          {error && (
            <MessageBar intent="error" style={{ marginBottom: 16 }}>
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          )}

          <div style={{
            border: `2px dashed ${tokens.colorNeutralStroke1}`,
            borderRadius: 8,
            padding: 48,
            textAlign: 'center',
            backgroundColor: tokens.colorNeutralBackground2
          }}>
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                <Spinner size="large" />
                <Text>Parsing Power App...</Text>
              </div>
            ) : (
              <>
                <DocumentRegular style={{ fontSize: 48, color: tokens.colorNeutralForeground3 }} />
                <Title3 style={{ marginTop: 16, display: 'block' }}>Drop .msapp file here</Title3>
                <Body1 style={{ color: tokens.colorNeutralForeground2, marginTop: 8 }}>
                  or click to browse
                </Body1>
                <input
                  type="file"
                  accept=".msapp"
                  onChange={handleFileUpload}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    cursor: 'pointer'
                  }}
                />
              </>
            )}
          </div>

          <div style={{ marginTop: 24 }}>
            <Button
              appearance="primary"
              icon={<ArrowUploadRegular />}
              size="large"
              style={{ width: '100%' }}
              onClick={() => document.querySelector('input[type="file"]')?.click()}
              disabled={loading}
            >
              Upload Power App
            </Button>
          </div>
        </Card>

        <Body1 style={{ color: tokens.colorNeutralForeground3, marginTop: 16 }}>
          Supports Canvas Apps exported as .msapp files
        </Body1>
      </div>
    );
  }

  // Emulator screen
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <div style={{
        width: showInspector ? 280 : 60,
        backgroundColor: tokens.colorNeutralBackground1,
        borderRight: `1px solid ${tokens.colorNeutralStroke1}`,
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.2s ease'
      }}>
        {/* Header */}
        <div style={{
          padding: 16,
          borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}>
          <PlayRegular style={{ fontSize: 24, color: tokens.colorBrandForeground1 }} />
          {showInspector && <Title3>Emulator</Title3>}
        </div>

        {showInspector && (
          <>
            {/* App Info */}
            <div style={{ padding: 16, borderBottom: `1px solid ${tokens.colorNeutralStroke1}` }}>
              <Body1 style={{ fontWeight: 600 }}>
                {appData.header?.AppName || 'Power App'}
              </Body1>
              <Body1 style={{ color: tokens.colorNeutralForeground2, fontSize: 12 }}>
                {appData.screenNames?.length || 0} screens
              </Body1>
            </div>

            {/* Screen Navigation */}
            <div style={{ padding: 16, flex: 1, overflow: 'auto' }}>
              <Body1 style={{ fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <NavigationRegular /> Screens
              </Body1>
              {appData.screenNames?.map((name, index) => (
                <Button
                  key={name}
                  appearance={index === currentScreenIndex ? 'primary' : 'subtle'}
                  style={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    marginBottom: 4
                  }}
                  onClick={() => {
                    setCurrentScreenIndex(index);
                    setSelectedControl(null);
                  }}
                >
                  {name}
                </Button>
              ))}
            </div>

            {/* Dev Mode Toggle */}
            <div style={{
              padding: 16,
              borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <CodeRegular />
              <Body1>Dev Mode</Body1>
              <Switch
                checked={devMode}
                onChange={(e, data) => setDevMode(data.checked)}
                style={{ marginLeft: 'auto' }}
              />
            </div>

            {/* Selected Control Info */}
            {devMode && selectedControl && (
              <div style={{
                padding: 16,
                borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
                maxHeight: 300,
                overflow: 'auto'
              }}>
                <Body1 style={{ fontWeight: 600, marginBottom: 8 }}>
                  <EyeRegular style={{ marginRight: 8 }} />
                  {selectedControl.name}
                </Body1>
                <div style={{
                  fontSize: 11,
                  fontFamily: 'monospace',
                  backgroundColor: tokens.colorNeutralBackground2,
                  padding: 8,
                  borderRadius: 4
                }}>
                  <div><strong>Type:</strong> {selectedControl.type}</div>
                  {selectedControl.variant && (
                    <div><strong>Variant:</strong> {selectedControl.variant}</div>
                  )}
                  <div style={{ marginTop: 8 }}>
                    <strong>Properties:</strong>
                    <pre style={{
                      margin: '4px 0 0 0',
                      fontSize: 10,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all'
                    }}>
                      {JSON.stringify(selectedControl.properties, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* New App Button */}
            <div style={{ padding: 16, borderTop: `1px solid ${tokens.colorNeutralStroke1}` }}>
              <Button
                appearance="subtle"
                icon={<ArrowUploadRegular />}
                style={{ width: '100%' }}
                onClick={() => {
                  setAppData(null);
                  setCurrentScreenIndex(0);
                  setSelectedControl(null);
                  setError(null);
                }}
              >
                Load New App
              </Button>
            </div>
          </>
        )}

        {/* Toggle Sidebar */}
        <Button
          appearance="subtle"
          style={{
            position: 'absolute',
            top: 16,
            left: showInspector ? 250 : 30,
            transition: 'left 0.2s ease'
          }}
          onClick={() => setShowInspector(!showInspector)}
        >
          {showInspector ? '◀' : '▶'}
        </Button>
      </div>

      {/* Main Content - Screen Preview */}
      <div style={{
        flex: 1,
        backgroundColor: '#e0e0e0',
        overflow: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24
      }}>
        <div style={{
          backgroundColor: 'white',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          borderRadius: 8,
          overflow: 'hidden',
          width: '100%',
          maxWidth: 1400,
          height: 'calc(100vh - 48px)'
        }}>
          <ScreenRenderer
            screen={currentScreen}
            devMode={devMode}
            onControlClick={handleControlClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
