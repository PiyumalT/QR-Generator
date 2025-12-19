import { useState } from 'react';
import './ExportPanel.css';
import { copyToClipboard } from '../utils/queryParams';

const ExportPanel = ({ canvasRef, config, onGenerateShareUrl, onGenerateEmbedCode }) => {
    const [resolution, setResolution] = useState(1024);
    const [showCopyFeedback, setShowCopyFeedback] = useState(false);
    const [exportFormat, setExportFormat] = useState('png');
    const [showPrivacyWarning, setShowPrivacyWarning] = useState(false);
    const [pendingCopyAction, setPendingCopyAction] = useState(null);

    const handleExportImage = () => {
        const canvas = canvasRef.current;
        if (!canvas) {
            alert('No QR code to export. Please generate a QR code first.');
            return;
        }

        // Create a temporary canvas with the desired resolution
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = resolution;
        tempCanvas.height = resolution;
        const ctx = tempCanvas.getContext('2d');

        // Draw the QR code scaled to the new resolution
        ctx.drawImage(canvas, 0, 0, resolution, resolution);

        // Determine the MIME type based on format
        let mimeType = 'image/png';
        let extension = 'png';

        if (exportFormat === 'jpg' || exportFormat === 'jpeg') {
            mimeType = 'image/jpeg';
            extension = 'jpg';
        } else if (exportFormat === 'svg') {
            // For SVG, we'll need to convert canvas to SVG
            handleExportSVG();
            return;
        }

        // Convert to blob and download
        tempCanvas.toBlob((blob) => {
            if (blob) {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.download = `qrcode-${Date.now()}.${extension}`;
                link.href = url;
                link.click();
                URL.revokeObjectURL(url);
            }
        }, mimeType, exportFormat === 'jpg' ? 0.95 : 1.0);
    };

    const handleExportSVG = () => {
        const canvas = canvasRef.current;
        if (!canvas) {
            alert('No QR code to export. Please generate a QR code first.');
            return;
        }

        // Convert canvas to data URL
        const dataURL = canvas.toDataURL('image/png');

        // Create SVG with embedded image
        const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${resolution}" height="${resolution}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <image width="${resolution}" height="${resolution}" xlink:href="${dataURL}"/>
</svg>`;

        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `qrcode-${Date.now()}.svg`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleCopyShareUrl = async () => {
        // Check if logo is uploaded
        if (config.logoImage) {
            setShowPrivacyWarning(true);
            setPendingCopyAction('share');
            return;
        }

        await executeCopy('share');
    };

    const handleCopyEmbedCode = async () => {
        // Check if logo is uploaded
        if (config.logoImage) {
            setShowPrivacyWarning(true);
            setPendingCopyAction('embed');
            return;
        }

        await executeCopy('embed');
    };

    const executeCopy = async (type) => {
        const text = type === 'share' ? onGenerateShareUrl() : onGenerateEmbedCode();
        const success = await copyToClipboard(text);

        if (success) {
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        }

        setShowPrivacyWarning(false);
        setPendingCopyAction(null);
    };

    const handleCopyAnyway = () => {
        if (pendingCopyAction) {
            executeCopy(pendingCopyAction);
        }
    };

    const handleCancelCopy = () => {
        setShowPrivacyWarning(false);
        setPendingCopyAction(null);
    };

    return (
        <div className="export-panel-container">
            <h3>Export & Share</h3>

            <div className="export-section">
                <label className="label">Export Format</label>

                <div className="format-selector">
                    {['png', 'jpg', 'svg'].map((format) => (
                        <button
                            key={format}
                            className={`format-btn ${exportFormat === format ? 'active' : ''}`}
                            onClick={() => setExportFormat(format)}
                        >
                            {format.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div className="export-buttons">
                    <button className="btn btn-primary" onClick={handleExportImage}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download {exportFormat.toUpperCase()}
                    </button>

                    <div className="resolution-control">
                        <label className="label" htmlFor="resolution">
                            Resolution: {resolution}px
                        </label>
                        <input
                            id="resolution"
                            type="range"
                            min="256"
                            max="2048"
                            step="256"
                            value={resolution}
                            onChange={(e) => setResolution(parseInt(e.target.value))}
                            className="slider"
                        />
                        <div className="resolution-labels">
                            <span>256px</span>
                            <span>512px</span>
                            <span>1024px</span>
                            <span>2048px</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="export-section">
                <label className="label">Share & Embed</label>
                <div className="share-buttons">
                    <button className="btn btn-secondary" onClick={handleCopyShareUrl}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                        Copy Share URL
                    </button>

                    <button className="btn btn-secondary" onClick={handleCopyEmbedCode}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="16 18 22 12 16 6" />
                            <polyline points="8 6 2 12 8 18" />
                        </svg>
                        Copy Embed Code
                    </button>
                </div>

                {showCopyFeedback && (
                    <div className="copy-feedback">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Copied to clipboard!</span>
                    </div>
                )}

                {showPrivacyWarning && (
                    <div className="privacy-warning" onClick={handleCancelCopy}>
                        <div className="privacy-warning-content" onClick={(e) => e.stopPropagation()}>
                            <div className="warning-header">
                                <div className="warning-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                        <line x1="12" y1="9" x2="12" y2="13" />
                                        <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                </div>
                                <h4>Privacy Notice</h4>
                            </div>
                            <div className="warning-body">
                                <p>We don't save data to protect your privacy. Uploaded images (logo) won't be included in the share link.</p>
                            </div>
                            <div className="warning-actions">
                                <button className="btn btn-secondary" onClick={handleCancelCopy}>Cancel</button>
                                <button className="btn btn-primary" onClick={handleCopyAnyway}>Copy Anyway</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExportPanel;
