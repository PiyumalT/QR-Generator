import { useState, useEffect, useRef } from 'react';
import './App.css';
import QRPreview from './components/QRPreview';
import DataInput from './components/DataInput';
import ColorPicker from './components/ColorPicker';
import StyleControls from './components/StyleControls';
import PresetSelector from './components/PresetSelector';
import ImageUpload from './components/ImageUpload';
import ExportPanel from './components/ExportPanel';
import { parseQueryParams, generateShareUrl, generateEmbedCode } from './utils/queryParams';
import { getPreset } from './utils/presets';

function App() {
  const canvasRef = useRef(null);
  const [embedMode, setEmbedMode] = useState(false);

  // QR Configuration State
  const [qrData, setQrData] = useState('');
  const [dataType, setDataType] = useState('text');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [useGradient, setUseGradient] = useState(false);
  const [gradientColor2, setGradientColor2] = useState('#ec4899');
  const [gradientDirection, setGradientDirection] = useState('to right');
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState('M');
  const [dotStyle, setDotStyle] = useState('square');
  const [cornerStyle, setCornerStyle] = useState('square');
  const [logoImage, setLogoImage] = useState(null);
  const [logoSize, setLogoSize] = useState(20);
  const [logoPadding, setLogoPadding] = useState(10);
  const [logoOpacity, setLogoOpacity] = useState(100);

  // Initialize from query parameters
  useEffect(() => {
    const params = parseQueryParams();

    if (params.data) setQrData(params.data);
    if (params.dataType) setDataType(params.dataType);
    if (params.fgColor) setFgColor(params.fgColor);
    if (params.bgColor) setBgColor(params.bgColor);
    if (params.useGradient) setUseGradient(params.useGradient);
    if (params.gradientColor2) setGradientColor2(params.gradientColor2);
    if (params.gradientDirection) setGradientDirection(params.gradientDirection);
    if (params.errorCorrectionLevel) setErrorCorrectionLevel(params.errorCorrectionLevel);
    if (params.dotStyle) setDotStyle(params.dotStyle);
    if (params.cornerStyle) setCornerStyle(params.cornerStyle);
    // Logo images removed for privacy - not loaded from URL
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

      // Check if preset has gradient
      if (preset.config.gradient) {
        setUseGradient(true);
        if (preset.config.gradient.colorStops && preset.config.gradient.colorStops.length > 1) {
          setGradientColor2(preset.config.gradient.colorStops[1]);
        }
      }
    }
  };

  const handleGenerateShareUrl = () => {
    return generateShareUrl({
      data: qrData,
      dataType,
      fgColor,
      bgColor,
      useGradient,
      gradientColor2,
      gradientDirection,
      errorCorrectionLevel,
      dotStyle,
      cornerStyle,
      logoImage,
      logoSize,
      logoPadding,
      logoOpacity
    });
  };

  const handleGenerateEmbedCode = () => {
    return generateEmbedCode({
      data: qrData,
      dataType,
      fgColor,
      bgColor,
      useGradient,
      gradientColor2,
      gradientDirection,
      errorCorrectionLevel,
      dotStyle,
      cornerStyle,
      logoImage,
      logoSize,
      logoPadding,
      logoOpacity
    });
  };

  const config = {
    data: qrData,
    dataType,
    fgColor,
    bgColor,
    useGradient,
    gradientColor2,
    gradientDirection,
    errorCorrectionLevel,
    dotStyle,
    cornerStyle,
    logoImage,
    logoSize,
    logoPadding,
    logoOpacity
  };

  if (embedMode) {
    return (
      <div className="embed-container">
        <QRPreview
          data={qrData}
          fgColor={fgColor}
          bgColor={bgColor}
          useGradient={useGradient}
          gradientColor2={gradientColor2}
          gradientDirection={gradientDirection}
          errorCorrectionLevel={errorCorrectionLevel}
          dotStyle={dotStyle}
          cornerStyle={cornerStyle}
          logoImage={logoImage}
          logoSize={logoSize}
          logoPadding={logoPadding}
          logoOpacity={logoOpacity}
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
                <img src="/logo_QR_GENIUS_2.png" alt="QR Genius Logo" />
              </div>
              <div className="ms-3 d-flex flex-column">
                <h1>QR GENIUS</h1>
                <p className="tagline">Create stunning QR codes instantly • 100% Free • No signup required</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="row g-4">
            {/* Left Panel - Controls */}
            <aside className="col-lg-4 controls-panel">
              <div className="card panel-section">
                <div className="card-body">
                  <h2 className="section-title">Data</h2>
                  <DataInput
                    value={qrData}
                    onChange={setQrData}
                    dataType={dataType}
                    onDataTypeChange={setDataType}
                  />
                </div>
              </div>

              <div className="card panel-section">
                <div className="card-body">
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
              </div>

              <div className="card panel-section">
                <div className="card-body">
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
              </div>

              <div className="card panel-section">
                <div className="card-body">
                  <h2 className="section-title">Logo</h2>
                  <ImageUpload
                    logoImage={logoImage}
                    onLogoChange={setLogoImage}
                    logoSize={logoSize}
                    onLogoSizeChange={setLogoSize}
                    logoPadding={logoPadding}
                    onLogoPaddingChange={setLogoPadding}
                    logoOpacity={logoOpacity}
                    onLogoOpacityChange={setLogoOpacity}
                  />
                </div>
              </div>
            </aside>

            {/* Right Panel - Preview & Export */}
            <div className="col-lg-8 preview-panel">
              <div className="card panel-section">
                <div className="card-body">
                  <h2 className="section-title">Preview</h2>
                  <QRPreview
                    ref={canvasRef}
                    data={qrData}
                    fgColor={fgColor}
                    bgColor={bgColor}
                    useGradient={useGradient}
                    gradientColor2={gradientColor2}
                    gradientDirection={gradientDirection}
                    errorCorrectionLevel={errorCorrectionLevel}
                    dotStyle={dotStyle}
                    cornerStyle={cornerStyle}
                    logoImage={logoImage}
                    logoSize={logoSize}
                    logoPadding={logoPadding}
                    logoOpacity={logoOpacity}
                  />
                </div>
              </div>

              <ExportPanel
                canvasRef={canvasRef}
                config={config}
                onGenerateShareUrl={handleGenerateShareUrl}
                onGenerateEmbedCode={handleGenerateEmbedCode}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} QR GENIUS. All rights reserved. developed by 
            <a href="https://github.com/PiyumalT" target="_blank" rel="noopener noreferrer"> PiyumalT</a>.
          </p>

        </div>
      </footer>
    </div>
  );
}

export default App;
