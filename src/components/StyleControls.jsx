import { MdSquare, MdCircle } from 'react-icons/md';
import { BsShieldCheck, BsShieldFillCheck } from 'react-icons/bs';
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
        { value: 'square', label: 'Square', icon: <MdSquare /> },
        { value: 'rounded', label: 'Rounded', icon: <MdSquare /> },
        { value: 'circular', label: 'Circular', icon: <MdCircle /> }
    ];

    const cornerStyles = [
        { value: 'square', label: 'Square' },
        { value: 'rounded', label: 'Rounded' },
        { value: 'extra-rounded', label: 'Extra' }
    ];

    const errorLevels = [
        {
            value: 'L',
            label: 'Low',
            description: '7% recovery',
            icon: <BsShieldCheck />
        },
        {
            value: 'M',
            label: 'Medium',
            description: '15% recovery',
            icon: <BsShieldCheck />
        },
        {
            value: 'Q',
            label: 'High',
            description: '25% recovery',
            icon: <BsShieldFillCheck />
        },
        {
            value: 'H',
            label: 'Highest',
            description: '30% recovery',
            icon: <BsShieldFillCheck />
        }
    ];

    return (
        <div className="style-controls-container">
            {/* Dot Style - Hidden since it doesn't work */}
            {/* <div className="control-group">
        <label className="control-label">Dot Style</label>
        <div className="button-group">
          {dotStyles.map((style) => (
            <button
              key={style.value}
              className={`style-btn ${dotStyle === style.value ? 'active' : ''}`}
              onClick={() => onDotStyleChange(style.value)}
              title={style.label}
            >
              <span className="btn-icon">{style.icon}</span>
              <span className="btn-label">{style.label}</span>
            </button>
          ))}
        </div>
      </div> */}

            <div className="control-group">
                <label className="control-label">Corner Style</label>
                <div className="button-group">
                    {cornerStyles.map((style) => (
                        <button
                            key={style.value}
                            className={`style-btn ${cornerStyle === style.value ? 'active' : ''}`}
                            onClick={() => onCornerStyleChange(style.value)}
                        >
                            <span className="btn-label">{style.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="control-group">
                <label className="control-label">Error Correction</label>
                <p className="control-description">Higher levels allow QR codes to be scanned even if partially damaged</p>
                <div className="error-correction-grid">
                    {errorLevels.map((level) => (
                        <button
                            key={level.value}
                            className={`error-level-card ${errorCorrectionLevel === level.value ? 'active' : ''}`}
                            onClick={() => onErrorCorrectionChange(level.value)}
                        >
                            <div className="card-icon">{level.icon}</div>
                            <div className="card-content">
                                <div className="card-label">{level.label}</div>
                                <div className="card-description">{level.description}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StyleControls;
