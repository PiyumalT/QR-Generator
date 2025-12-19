import { useState, useEffect } from 'react';
import './DataInput.css';
import { validateQRData } from '../utils/qrGenerator';

const DataInput = ({ value, onChange, dataType, onDataTypeChange }) => {
    const [validation, setValidation] = useState({ valid: true });
    const [charCount, setCharCount] = useState(0);
    const [rawValue, setRawValue] = useState('');

    useEffect(() => {
        // Extract raw value without prefix
        let raw = value || '';
        if (raw.startsWith('mailto:')) raw = raw.substring(7);
        else if (raw.startsWith('tel:')) raw = raw.substring(4);
        else if (raw.startsWith('sms:')) raw = raw.substring(4);
        else if (raw.startsWith('http://') || raw.startsWith('https://')) {
            // Keep URL as is for display
        }
        setRawValue(raw);

        setCharCount(value?.length || 0);
        if (value) {
            const result = validateQRData(value);
            setValidation(result);
        } else {
            setValidation({ valid: true });
        }
    }, [value]);

    const applyPrefix = (inputValue, type) => {
        if (!inputValue) return '';

        switch (type) {
            case 'email':
                return `mailto:${inputValue}`;
            case 'phone':
                return `tel:${inputValue}`;
            case 'sms':
                return `sms:${inputValue}`;
            case 'url':
                // Add https:// if not present and looks like URL
                if (!inputValue.startsWith('http://') && !inputValue.startsWith('https://')) {
                    if (inputValue.includes('.') || inputValue.startsWith('www.')) {
                        return `https://${inputValue}`;
                    }
                }
                return inputValue;
            case 'text':
            default:
                return inputValue;
        }
    };

    const handleChange = (e) => {
        const inputValue = e.target.value;
        setRawValue(inputValue);

        // Apply prefix based on data type
        const finalValue = applyPrefix(inputValue, dataType);
        onChange(finalValue);
    };

    const handleTypeChange = (type) => {
        onDataTypeChange(type);
        // Immediately re-apply the value with new type
        const finalValue = applyPrefix(rawValue, type);
        onChange(finalValue);
    };

    const dataTypes = [
        { value: 'text', label: 'Text', icon: '📝' },
        { value: 'url', label: 'URL', icon: '🔗' },
        { value: 'email', label: 'Email', icon: '📧' },
        { value: 'phone', label: 'Phone', icon: '📱' },
        { value: 'sms', label: 'SMS', icon: '💬' }
    ];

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

            {/* Data Type Selector */}
            <div className="data-type-selector">
                {dataTypes.map((type) => (
                    <button
                        key={type.value}
                        className={`data-type-btn ${dataType === type.value ? 'active' : ''}`}
                        onClick={() => handleTypeChange(type.value)}
                        title={type.label}
                    >
                        <span className="type-icon">{type.icon}</span>
                        <span className="type-label">{type.label}</span>
                    </button>
                ))}
            </div>

            <textarea
                id="qr-data"
                className={`textarea ${!validation.valid ? 'error' : ''}`}
                placeholder={
                    dataType === 'email' ? 'Enter email address...' :
                        dataType === 'phone' ? 'Enter phone number...' :
                            dataType === 'sms' ? 'Enter phone number...' :
                                dataType === 'url' ? 'Enter website URL...' :
                                    'Enter text or any data...'
                }
                value={rawValue}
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

            {dataType !== 'text' && rawValue && (
                <div className="data-preview">
                    <span className="preview-label">QR will encode:</span>
                    <code className="preview-value">{value}</code>
                </div>
            )}
        </div>
    );
};

export default DataInput;
