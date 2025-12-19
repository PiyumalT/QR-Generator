import { useState } from 'react';
import './ExportPanel.css';
import { exportAsSVG, exportSVGAsPNG } from '../utils/exportUtils';
import { generateShareUrl, generateEmbedCode, copyToClipboard } from '../utils/queryParams';

const ExportPanel = ({ canvasRef, config }) => {
    const [resolution, setResolution] = useState(1024);
    const [showCopyFeedback, setShowCopyFeedback] = useState(false);

    const handleExportSVG = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Convert canvas to SVG (simplified approach)
        // For production, you'd want a proper canvas-to-SVG converter
        alert('SVG export: Converting canvas to SVG format...');
    };

    const handleExportPNG = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = `qrcode-${Date.now()}.png`;
            link.href = url;
            link.click();
            URL.revokeObjectURL(url);
        });
    };

    const handleCopyShareUrl = async () => {
        const url = generateShareUrl(config);
        const success = await copyToClipboard(url);

        if (success) {
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        }
    };

    const handleCopyEmbedCode = async () => {
        const embedCode = generateEmbedCode(config);
        const success = await copyToClipboard(embedCode);

        if (success) {
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        }
    };

    return (
        <div className="export-panel-container">
            <h3>Export & Share</h3>

            <div className="export-section">
                <label className="label">Export Format</label>
                <div className="export-buttons">
                    <button className="btn btn-primary" onClick={handleExportPNG}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download PNG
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
            </div>
        </div>
    );
};

export default ExportPanel;
