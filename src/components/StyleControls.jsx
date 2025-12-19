import './StyleControls.css';

const StyleControls = ({
    dotStyle,
    onDotStyleChange,
    cornerStyle,
    onCornerStyleChange,
    errorCorrectionLevel,
    onErrorCorrectionChange
}) => {
    const dotStyles = [
        { value: 'square', label: 'Square', icon: '⬛' },
        { value: 'rounded', label: 'Rounded', icon: '⬜' },
        { value: 'circular', label: 'Circular', icon: '⚫' }
    ];

    const cornerStyles = [
        { value: 'square', label: 'Square' },
        { value: 'rounded', label: 'Rounded' },
        { value: 'extra-rounded', label: 'Extra Rounded' }
    ];

    const errorLevels = [
        { value: 'L', label: 'Low (7%)', description: 'Minimal recovery' },
        { value: 'M', label: 'Medium (15%)', description: 'Balanced' },
        { value: 'Q', label: 'Quartile (25%)', description: 'Good recovery' },
        { value: 'H', label: 'High (30%)', description: 'Best for logos' }
    ];

    return (
        <div className="style-controls-container">
            {/* Dot Style */}
            <div className="control-group">
                <label className="label">Dot Style</label>
                <div className="button-group">
                    {dotStyles.map((style) => (
                        <button
                            key={style.value}
                            className={`btn btn-secondary ${dotStyle === style.value ? 'active' : ''}`}
                            onClick={() => onDotStyleChange(style.value)}
                        >
                            <span className="icon">{style.icon}</span>
                            <span>{style.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Corner Style */}
            <div className="control-group">
                <label className="label">Corner Style</label>
                <div className="button-group">
                    {cornerStyles.map((style) => (
                        <button
                            key={style.value}
                            className={`btn btn-secondary ${cornerStyle === style.value ? 'active' : ''}`}
                            onClick={() => onCornerStyleChange(style.value)}
                        >
                            {style.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Error Correction */}
            <div className="control-group">
                <label className="label">Error Correction Level</label>
                <div className="error-correction-grid">
                    {errorLevels.map((level) => (
                        <button
                            key={level.value}
                            className={`error-level-btn ${errorCorrectionLevel === level.value ? 'active' : ''}`}
                            onClick={() => onErrorCorrectionChange(level.value)}
                        >
                            <div className="level-header">
                                <span className="level-badge">{level.value}</span>
                                <span className="level-label">{level.label}</span>
                            </div>
                            <span className="level-description">{level.description}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StyleControls;
