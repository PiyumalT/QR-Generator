import { useState } from 'react';
import { MdContentCopy, MdCheck, MdFileDownload, MdLink, MdCode } from 'react-icons/md';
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

        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = resolution;
        tempCanvas.height = resolution;
        const ctx = tempCanvas.getContext('2d');

        ctx.drawImage(canvas, 0, 0, resolution, resolution);

        let mimeType = 'image/png';
        let extension = 'png';

        if (exportFormat === 'jpg' || exportFormat === 'jpeg') {
            mimeType = 'image/jpeg';
            extension = 'jpg';
        } else if (exportFormat === 'svg') {
            handleExportSVG();
            return;
        }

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

        const dataURL = canvas.toDataURL('image/png');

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
        if (config.logoImage) {
            setShowPrivacyWarning(true);
            setPendingCopyAction('share');
            return;
        }

        await executeCopy('share');
    };

    const handleCopyEmbedCode = async () => {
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
        <div className="card panel-section">
            <div className="card-body">
                <h3 className="section-title">Export & Share</h3>

                <div className="export-section mb-4">
                    <label className="form-label">Export Format</label>

                    <div className="btn-group w-100 format-selector" role="group">
                        {['png', 'jpg', 'svg'].map((format) => (
                            <button
                                key={format}
                                type="button"
                                className={`btn ${exportFormat === format ? 'btn-primary' : 'btn-outline-secondary'} format-btn`}
                                onClick={() => setExportFormat(format)}
                            >
                                {format.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <div className="export-buttons mt-3">
                        <button className="btn btn-primary w-100" onClick={handleExportImage}>
                            <MdFileDownload size={20} />
                            Download {exportFormat.toUpperCase()}
                        </button>

                        <div className="resolution-control mt-3">
                            <label className="form-label" htmlFor="resolution">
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
                                className="form-range slider"
                            />
                            <div className="resolution-labels d-flex justify-content-between">
                                <span>256px</span>
                                <span>512px</span>
                                <span>1024px</span>
                                <span>2048px</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="export-section">
                    <label className="form-label">Share & Embed</label>
                    <div className="share-buttons d-grid gap-2">
                        <button className="btn btn-secondary" onClick={handleCopyShareUrl}>
                            <MdLink size={20} />
                            Copy Share URL
                        </button>

                        <button className="btn btn-secondary" onClick={handleCopyEmbedCode}>
                            <MdCode size={20} />
                            Copy Embed Code
                        </button>
                    </div>

                    {showCopyFeedback && (
                        <div className="alert alert-success copy-feedback mt-3 d-flex align-items-center" role="alert">
                            <MdCheck size={20} />
                            <span className="ms-2">Copied to clipboard!</span>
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
                                <div className="warning-actions d-flex gap-3 justify-content-end">
                                    <button className="btn btn-secondary" onClick={handleCancelCopy}>Cancel</button>
                                    <button className="btn btn-primary" onClick={handleCopyAnyway}>Copy Anyway</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExportPanel;
