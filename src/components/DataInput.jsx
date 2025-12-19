import { useState, useEffect } from 'react';
import './DataInput.css';
import { validateQRData } from '../utils/qrGenerator';

const DataInput = ({ value, onChange }) => {
    const [validation, setValidation] = useState({ valid: true });
    const [charCount, setCharCount] = useState(0);

    useEffect(() => {
        setCharCount(value?.length || 0);
        if (value) {
            const result = validateQRData(value);
            setValidation(result);
        } else {
            setValidation({ valid: true });
        }
    }, [value]);

    const handleChange = (e) => {
        onChange(e.target.value);
    };

    return (
        <div className="data-input-container">
            <div className="input-header">
                <label className="label" htmlFor="qr-data">
                    QR Code Data
                </label>
                <span className={`char-count ${charCount > 3000 ? 'warning' : ''}`}>
                    {charCount} / 4000
                </span>
            </div>

            <textarea
                id="qr-data"
                className={`textarea ${!validation.valid ? 'error' : ''}`}
                placeholder="Enter text, URL, or any data you want to encode..."
                value={value || ''}
                onChange={handleChange}
                rows={4}
            />

            {!validation.valid && (
                <div className="validation-error">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{validation.error}</span>
                </div>
            )}

            <div className="quick-examples">
                <span className="examples-label">Quick examples:</span>
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onChange('https://example.com')}
                >
                    URL
                </button>
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onChange('mailto:hello@example.com')}
                >
                    Email
                </button>
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onChange('tel:+1234567890')}
                >
                    Phone
                </button>
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onChange('Hello, World!')}
                >
                    Text
                </button>
            </div>
        </div>
    );
};

export default DataInput;
