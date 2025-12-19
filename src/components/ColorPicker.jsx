import './ColorPicker.css';

const ColorPicker = ({ label, value, onChange, enableGradient, gradientColor2, onGradientColor2Change, gradientDirection, onGradientDirectionChange }) => {
    const handleChange = (e) => {
        onChange(e.target.value);
    };

    const presetColors = [
        '#000000', '#FFFFFF', '#6366f1', '#ec4899',
        '#14b8a6', '#f59e0b', '#10b981', '#ef4444',
        '#8b5cf6', '#0ea5e9', '#f97316', '#84cc16'
    ];

    const gradientDirections = [
        { value: 'to right', label: '→', title: 'Left to Right' },
        { value: 'to left', label: '←', title: 'Right to Left' },
        { value: 'to bottom', label: '↓', title: 'Top to Bottom' },
        { value: 'to top', label: '↑', title: 'Bottom to Top' },
        { value: 'to bottom right', label: '↘', title: 'Diagonal ↘' },
        { value: 'to bottom left', label: '↙', title: 'Diagonal ↙' },
        { value: 'to top right', label: '↗', title: 'Diagonal ↗' },
        { value: 'to top left', label: '↖', title: 'Diagonal ↖' },
    ];

    return (
        <div className="color-picker-container">
            <label className="label">{label}</label>

            <div className="color-picker-wrapper">
                <div className="color-input-group">
                    <input
                        type="color"
                        className="color-input"
                        value={value || '#000000'}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        className="input color-text-input"
                        value={value || '#000000'}
                        onChange={handleChange}
                        placeholder="#000000"
                        maxLength={7}
                    />
                </div>

                <div className="color-presets">
                    {presetColors.map((color) => (
                        <button
                            key={color}
                            className={`color-preset ${value === color ? 'active' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => onChange(color)}
                            title={color}
                            aria-label={`Select color ${color}`}
                        >
                            {value === color && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>

                {enableGradient && (
                    <div className="gradient-controls">
                        <div className="gradient-header">
                            <span className="gradient-label">Gradient Color 2</span>
                        </div>
                        <div className="color-input-group">
                            <input
                                type="color"
                                className="color-input"
                                value={gradientColor2 || '#ec4899'}
                                onChange={(e) => onGradientColor2Change(e.target.value)}
                            />
                            <input
                                type="text"
                                className="input color-text-input"
                                value={gradientColor2 || '#ec4899'}
                                onChange={(e) => onGradientColor2Change(e.target.value)}
                                placeholder="#ec4899"
                                maxLength={7}
                            />
                        </div>

                        <div className="gradient-direction-selector">
                            <span className="gradient-label">Direction</span>
                            <div className="direction-grid">
                                {gradientDirections.map((dir) => (
                                    <button
                                        key={dir.value}
                                        className={`direction-btn ${gradientDirection === dir.value ? 'active' : ''}`}
                                        onClick={() => onGradientDirectionChange(dir.value)}
                                        title={dir.title}
                                    >
                                        {dir.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="gradient-preview" style={{
                            background: `linear-gradient(${gradientDirection || 'to right'}, ${value}, ${gradientColor2})`
                        }}>
                            <span>Gradient Preview</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ColorPicker;
