// Preset configurations for quick QR code styling
export const presets = {
  minimal: {
    name: 'Minimal',
    description: 'Clean and simple design',
    config: {
      fgColor: '#000000',
      bgColor: '#FFFFFF',
      dotStyle: 'square',
      cornerStyle: 'square',
      errorCorrectionLevel: 'M',
    }
  },
  rounded: {
    name: 'Rounded',
    description: 'Soft, rounded corners',
    config: {
      fgColor: '#1e293b',
      bgColor: '#f1f5f9',
      dotStyle: 'rounded',
      cornerStyle: 'rounded',
      errorCorrectionLevel: 'M',
    }
  },
  bold: {
    name: 'Bold',
    description: 'High contrast and visibility',
    config: {
      fgColor: '#0f172a',
      bgColor: '#ffffff',
      dotStyle: 'square',
      cornerStyle: 'extra-rounded',
      errorCorrectionLevel: 'H',
    }
  },
  gradient: {
    name: 'Gradient',
    description: 'Modern gradient style',
    config: {
      fgColor: '#6366f1',
      bgColor: '#f1f5f9',
      dotStyle: 'circular',
      cornerStyle: 'rounded',
      errorCorrectionLevel: 'M',
      gradient: {
        type: 'linear',
        colorStops: ['#6366f1', '#ec4899'],
        rotation: 135
      }
    }
  },
  logoFriendly: {
    name: 'Logo Friendly',
    description: 'Optimized for center logos',
    config: {
      fgColor: '#1e293b',
      bgColor: '#ffffff',
      dotStyle: 'rounded',
      cornerStyle: 'extra-rounded',
      errorCorrectionLevel: 'H',
      logoConfig: {
        excavate: true,
        size: 20,
        padding: 10
      }
    }
  },
  neon: {
    name: 'Neon',
    description: 'Vibrant neon colors',
    config: {
      fgColor: '#14b8a6',
      bgColor: '#0f172a',
      dotStyle: 'circular',
      cornerStyle: 'rounded',
      errorCorrectionLevel: 'M',
    }
  }
};

export const getPreset = (presetName) => {
  return presets[presetName] || presets.minimal;
};

export const getPresetNames = () => {
  return Object.keys(presets);
};

export const getPresetsList = () => {
  return Object.entries(presets).map(([key, value]) => ({
    id: key,
    ...value
  }));
};
