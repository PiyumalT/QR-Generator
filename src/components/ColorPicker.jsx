import { useState } from 'react';
import { MdColorLens, MdSwapVert } from 'react-icons/md';
import './ColorPicker.css';

const ColorPicker = ({ label, value, onChange }) => {
    const [colorFormat, setColorFormat] = useState('hex');
    const [inputValue, setInputValue] = useState('');

    // Convert HEX to RGB
    const hexToRgb = (hex) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    };

    // Convert RGB to HEX
    const rgbToHex = (r, g, b) => {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    };

    // Convert HEX to HSL
    const hexToHsl = (hex) => {
        const rgb = hexToRgb(hex);
        if (!rgb) return null;

        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    };

    // Convert HSL to HEX
    const hslToHex = (h, s, l) => {
        s /= 100;
        l /= 100;

        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = l - c / 2;
        let r = 0, g = 0, b = 0;

        if (0 <= h && h < 60) {
            r = c; g = x; b = 0;
        } else if (60 <= h && h < 120) {
            r = x; g = c; b = 0;
        } else if (120 <= h && h < 180) {
            r = 0; g = c; b = x;
        } else if (180 <= h && h < 240) {
            r = 0; g = x; b = c;
        } else if (240 <= h && h < 300) {
            r = x; g = 0; b = c;
        } else if (300 <= h && h < 360) {
            r = c; g = 0; b = x;
        }

        const rHex = Math.round((r + m) * 255);
        const gHex = Math.round((g + m) * 255);
        const bHex = Math.round((b + m) * 255);

        return rgbToHex(rHex, gHex, bHex);
    };

    // Get display value based on format
    const getDisplayValue = () => {
        if (!value) return '';

        switch (colorFormat) {
            case 'rgb': {
                const rgb = hexToRgb(value);
                return rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : '';
            }
            case 'hsl': {
                const hsl = hexToHsl(value);
                return hsl ? `${hsl.h}°, ${hsl.s}%, ${hsl.l}%` : '';
            }
            case 'hex':
            default:
                return value;
        }
    };

    // Handle input change
    const handleInputChange = (e) => {
        const input = e.target.value;
        setInputValue(input);

        try {
            let hexColor = '';

            switch (colorFormat) {
                case 'hex':
                    hexColor = input.startsWith('#') ? input : `#${input}`;
                    if (/^#[0-9A-F]{6}$/i.test(hexColor)) {
                        onChange(hexColor);
                    }
                    break;

                case 'rgb': {
                    const parts = input.split(',').map(p => parseInt(p.trim()));
                    if (parts.length === 3 && parts.every(p => p >= 0 && p <= 255)) {
                        hexColor = rgbToHex(parts[0], parts[1], parts[2]);
                        onChange(hexColor);
                    }
                    break;
                }

                case 'hsl': {
                    const parts = input.replace(/[°%]/g, '').split(',').map(p => parseInt(p.trim()));
                    if (parts.length === 3 && parts[0] >= 0 && parts[0] <= 360 &&
                        parts[1] >= 0 && parts[1] <= 100 && parts[2] >= 0 && parts[2] <= 100) {
                        hexColor = hslToHex(parts[0], parts[1], parts[2]);
                        onChange(hexColor);
                    }
                    break;
                }
            }
        } catch (err) {
            // Invalid input, ignore
        }
    };

    const presetColors = [
        '#000000', '#ffffff', '#ef4444', '#f59e0b', '#10b981',
        '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#64748b'
    ];

    const formats = [
        { value: 'hex', label: 'HEX' },
        { value: 'rgb', label: 'RGB' },
        { value: 'hsl', label: 'HSL' }
    ];

    const getPlaceholder = () => {
        switch (colorFormat) {
            case 'rgb': return 'e.g., 255, 0, 0';
            case 'hsl': return 'e.g., 0°, 100%, 50%';
            case 'hex':
            default: return 'e.g., #FF0000';
        }
    };

    return (
        <div className="color-picker-container">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <label className="form-label mb-0">
                    {/* <MdColorLens className="me-2" /> */}
                    {label}
                </label>
                <div className="btn-group btn-group-sm" role="group">
                    {formats.map((format) => (
                        <button
                            key={format.value}
                            type="button"
                            className={`btn ${colorFormat === format.value ? 'btn-primary' : 'btn-outline-secondary'}`}
                            onClick={() => {
                                setColorFormat(format.value);
                                setInputValue('');
                            }}
                        >
                            {format.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="d-flex gap-2 align-items-center mb-3">
                <div className="color-preview" style={{ backgroundColor: value }}>
                    <input
                        type="color"
                        value={value || '#000000'}
                        onChange={(e) => onChange(e.target.value)}
                        className="color-input-native"
                        title="Pick a color"
                    />
                </div>

                <input
                    type="text"
                    className="form-control form-control-sm color-text-input"
                    value={inputValue || getDisplayValue()}
                    onChange={handleInputChange}
                    onFocus={() => setInputValue(getDisplayValue())}
                    onBlur={() => setInputValue('')}
                    placeholder={getPlaceholder()}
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
                    />
                ))}
            </div>
        </div>
    );
};

export default ColorPicker;
