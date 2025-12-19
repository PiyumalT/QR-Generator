import './ColorPicker.css';

const ColorPicker = ({ label, value, onChange }) => {
    const handleChange = (e) => {
        onChange(e.target.value);
    };

    const presetColors = [
        '#000000', '#FFFFFF', '#6366f1', '#ec4899',
        '#14b8a6', '#f59e0b', '#10b981', '#ef4444',
        '#8b5cf6', '#0ea5e9', '#f97316', '#84cc16'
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
            </div>
        </div>
    );
};

export default ColorPicker;
