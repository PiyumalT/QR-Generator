import './PresetSelector.css';
import { getPresetsList } from '../utils/presets';

const PresetSelector = ({ onPresetSelect }) => {
    const presets = getPresetsList();

    return (
        <div className="preset-selector-container">
            <label className="label">Quick Presets</label>
            <div className="presets-grid">
                {presets.map((preset) => (
                    <button
                        key={preset.id}
                        className="preset-card"
                        onClick={() => onPresetSelect(preset.id)}
                    >
                        <div className="preset-preview">
                            <div
                                className="preset-qr-mock"
                                style={{
                                    backgroundColor: preset.config.bgColor,
                                    borderRadius: preset.config.cornerStyle === 'rounded' ? '8px' :
                                        preset.config.cornerStyle === 'extra-rounded' ? '16px' : '2px'
                                }}
                            >
                                <div
                                    className="preset-dots"
                                    style={{
                                        backgroundColor: preset.config.fgColor,
                                        borderRadius: preset.config.dotStyle === 'circular' ? '50%' :
                                            preset.config.dotStyle === 'rounded' ? '20%' : '0'
                                    }}
                                />
                            </div>
                        </div>
                        <div className="preset-info">
                            <h4 className="preset-name">{preset.name}</h4>
                            <p className="preset-description">{preset.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PresetSelector;
