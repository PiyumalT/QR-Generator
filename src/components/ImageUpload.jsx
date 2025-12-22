import { useState } from 'react';
import './ImageUpload.css';

const ImageUpload = ({ logoImage, onLogoChange, logoSize, onLogoSizeChange, logoPadding, onLogoPaddingChange, logoOpacity, onLogoOpacityChange }) => {
    const [dragActive, setDragActive] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const processFile = (file) => {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            onLogoChange(e.target?.result);
        };
        reader.readAsDataURL(file);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const file = e.dataTransfer?.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleRemove = () => {
        onLogoChange(null);
    };

    return (
        <div className="image-upload-container">
            <label className="label">Center Logo (Optional)</label>

            {!logoImage ? (
                <div
                    className={`upload-area ${dragActive ? 'drag-active' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        id="logo-upload"
                        className="file-input"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <label htmlFor="logo-upload" className="upload-label">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        <span className="upload-text">
                            <strong>Click to upload</strong> or drag and drop
                        </span>
                        <span className="upload-hint">PNG, JPG, SVG up to 10MB</span>
                    </label>
                </div>
            ) : (
                <div className="logo-preview-container">
                    <div className="logo-preview">
                        <img src={logoImage} alt="Logo preview" />
                        <button className="remove-btn" onClick={handleRemove} aria-label="Remove logo">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>

                    <div className="logo-controls">
                        <div className="control-item">
                            <label className="label" htmlFor="logo-size">
                                Logo Size: {logoSize}%
                            </label>
                            <input
                                id="logo-size"
                                type="range"
                                min="10"
                                max="40"
                                value={logoSize}
                                onChange={(e) => onLogoSizeChange(parseInt(e.target.value))}
                                className="slider"
                            />
                        </div>

                        <div className="control-item">
                            <label className="label" htmlFor="logo-padding">
                                Padding: {logoPadding}px
                            </label>
                            <input
                                id="logo-padding"
                                type="range"
                                min="0"
                                max="20"
                                value={logoPadding}
                                onChange={(e) => onLogoPaddingChange(parseInt(e.target.value))}
                                className="slider"
                            />
                        </div>

                        <div className="control-item">
                            <label className="label" htmlFor="logo-opacity">
                                Transparency: {logoOpacity}%
                            </label>
                            <input
                                id="logo-opacity"
                                type="range"
                                min="0"
                                max="100"
                                value={logoOpacity}
                                onChange={(e) => onLogoOpacityChange(parseInt(e.target.value))}
                                className="slider"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
