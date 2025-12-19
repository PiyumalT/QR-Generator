import { useState, useEffect, useRef } from 'react';
import './App.css';
import QRPreview from './components/QRPreview';
import DataInput from './components/DataInput';
import ColorPicker from './components/ColorPicker';
import StyleControls from './components/StyleControls';
import PresetSelector from './components/PresetSelector';
import ImageUpload from './components/ImageUpload';
import ExportPanel from './components/ExportPanel';
import { parseQueryParams } from './utils/queryParams';
import { getPreset } from './utils/presets';

function App() {
  const canvasRef = useRef(null);
  const [embedMode, setEmbedMode] = useState(false);

  // QR Configuration State
  const [qrData, setQrData] = useState('');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState('M');
  const [dotStyle, setDotStyle] = useState('square');
  const [cornerStyle, setCornerStyle] = useState('square');
  const [logoImage, setLogoImage] = useState(null);
  const [logoSize, setLogoSize] = useState(20);
  const [logoPadding, setLogoPadding] = useState(10);

  // Initialize from query parameters
  useEffect(() => {
    const params = parseQueryParams();

    if (params.data) setQrData(params.data);
    if (params.fgColor) setFgColor(params.fgColor);
    if (params.bgColor) setBgColor(params.bgColor);
    if (params.errorCorrectionLevel) setErrorCorrectionLevel(params.errorCorrectionLevel);
    if (params.dotStyle) setDotStyle(params.dotStyle);
    if (params.cornerStyle) setCornerStyle(params.cornerStyle);
    if (params.embedMode) setEmbedMode(params.embedMode);

    // Apply preset if specified
    if (params.preset) {
      handlePresetSelect(params.preset);
    }
  }, []);

  const handlePresetSelect = (presetId) => {
    const preset = getPreset(presetId);
    if (preset && preset.config) {
      setFgColor(preset.config.fgColor);
      setBgColor(preset.config.bgColor);
      setDotStyle(preset.config.dotStyle);
      setCornerStyle(preset.config.cornerStyle);
      setErrorCorrectionLevel(preset.config.errorCorrectionLevel);
    }
  };

  const config = {
    data: qrData,
    fgColor,
    bgColor,
    errorCorrectionLevel,
    dotStyle,
    cornerStyle
  };

  if (embedMode) {
    return (
      <div className="embed-container">
        <QRPreview
          data={qrData}
          fgColor={fgColor}
          bgColor={bgColor}
          errorCorrectionLevel={errorCorrectionLevel}
          dotStyle={dotStyle}
          cornerStyle={cornerStyle}
          logoImage={logoImage}
          logoSize={logoSize}
          logoPadding={logoPadding}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <div>
                <h1>QR Code Generator</h1>
                <p className="tagline">Create custom QR codes instantly</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="app-layout">
            {/* Left Panel - Controls */}
            <aside className="controls-panel">
              <div className="panel-section">
                <h2 className="section-title">Data</h2>
                <DataInput value={qrData} onChange={setQrData} />
              </div>

              <div className="panel-section">
                <h2 className="section-title">Quick Presets</h2>
                <PresetSelector onPresetSelect={handlePresetSelect} />
              </div>

              <div className="panel-section">
                <h2 className="section-title">Colors</h2>
                <div className="color-controls">
                  <ColorPicker
                    label="Foreground Color"
                    value={fgColor}
                    onChange={setFgColor}
                  />
                  <ColorPicker
                    label="Background Color"
                    value={bgColor}
                    onChange={setBgColor}
                  />
                </div>
              </div>

              <div className="panel-section">
                <h2 className="section-title">Style</h2>
                <StyleControls
                  dotStyle={dotStyle}
                  onDotStyleChange={setDotStyle}
                  cornerStyle={cornerStyle}
                  onCornerStyleChange={setCornerStyle}
                  errorCorrectionLevel={errorCorrectionLevel}
                  onErrorCorrectionChange={setErrorCorrectionLevel}
                />
              </div>

              <div className="panel-section">
                <h2 className="section-title">Logo</h2>
                <ImageUpload
                  logoImage={logoImage}
                  onLogoChange={setLogoImage}
                  logoSize={logoSize}
                  onLogoSizeChange={setLogoSize}
                  logoPadding={logoPadding}
                  onLogoPaddingChange={setLogoPadding}
                />
              </div>
            </aside>

            {/* Right Panel - Preview & Export */}
            <div className="preview-panel">
              <div className="panel-section">
                <h2 className="section-title">Preview</h2>
                <QRPreview
                  data={qrData}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  errorCorrectionLevel={errorCorrectionLevel}
                  dotStyle={dotStyle}
                  cornerStyle={cornerStyle}
                  logoImage={logoImage}
                  logoSize={logoSize}
                  logoPadding={logoPadding}
                />
              </div>

              <ExportPanel canvasRef={canvasRef} config={config} />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>Built with React • 100% Client-Side • No Data Stored</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
