import { useState, useEffect } from 'react';
import { MdTextFields, MdLink, MdEmail, MdPhone, MdSms, MdInfo } from 'react-icons/md';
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

        const finalValue = applyPrefix(inputValue, dataType);
        onChange(finalValue);
    };

    const handleTypeChange = (type) => {
        onDataTypeChange(type);
        const finalValue = applyPrefix(rawValue, type);
        onChange(finalValue);
    };

    const dataTypes = [
        { value: 'text', label: 'Text', icon: <MdTextFields />, color: '#64748b' },
        { value: 'url', label: 'URL', icon: <MdLink />, color: '#3b82f6' },
        { value: 'email', label: 'Email', icon: <MdEmail />, color: '#8b5cf6' },
        { value: 'phone', label: 'Phone', icon: <MdPhone />, color: '#10b981' },
        { value: 'sms', label: 'SMS', icon: <MdSms />, color: '#f59e0b' }
    ];

    const getPlaceholder = () => {
        switch (dataType) {
            case 'email': return 'Enter email address...';
            case 'phone': return 'Enter phone number...';
            case 'sms': return 'Enter phone number for SMS...';
            case 'url': return 'Enter website URL...';
            default: return 'Enter any text or data...';
        }
    };

    return (
        <div className="data-input-container">
            <div className="input-header">
                <div className="header-left">
                    <label className="input-label">QR Code Data </label>
                    <span className={`char-count ${charCount > 3000 ? 'warning' : ''}`}>
                        {charCount} / 4000
                    </span>
                </div>
            </div>

            {/* Data Type Selector */}
            <div className="data-type-selector">
                {dataTypes.map((type) => (
                    <button
                        key={type.value}
                        className={`data-type-card ${dataType === type.value ? 'active' : ''}`}
                        onClick={() => handleTypeChange(type.value)}
                        style={{
                            '--type-color': type.color
                        }}
                    >
                        <div className="card-icon-wrapper">
                            {type.icon}
                        </div>
                        <span className="card-label">{type.label}</span>
                    </button>
                ))}
            </div>

            <div className="textarea-wrapper">
                <textarea
                    className={`data-textarea mt-3 p-2 w-full ${!validation.valid ? 'error' : ''}`}
                    placeholder={getPlaceholder()}
                    value={rawValue}
                    onChange={handleChange}
                    rows={4}
                />
            </div>

            {!validation.valid && (
                <div className="validation-error">
                    <MdInfo size={16} />
                    <span>{validation.error}</span>
                </div>
            )}

            {dataType !== 'text' && rawValue && (
                <div className="data-preview">
                    <div className="preview-header">
                        <MdInfo size={14} />
                        <span className="preview-label">QR will encode:</span>
                    </div>
                    <code className="preview-value">{value}</code>
                </div>
            )}
        </div>
    );
};

export default DataInput;
