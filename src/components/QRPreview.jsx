import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import './QRPreview.css';
import { generateQRCanvas } from '../utils/qrGenerator';

const QRPreview = forwardRef(({
    data,
    fgColor,
    bgColor,
    useGradient,
    gradientColor2,
    gradientDirection,
    errorCorrectionLevel,
    dotStyle,
    cornerStyle,
    logoImage,
    logoSize,
    logoPadding,
    logoOpacity = 100,
    size = 400
}, ref) => {
    const canvasRef = useRef(null);
    const [qrCanvas, setQrCanvas] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Expose canvas ref to parent
    useImperativeHandle(ref, () => canvasRef.current);

    useEffect(() => {
        const generateQR = async () => {
            if (!data || data.trim() === '') {
                return;
            }

            setIsGenerating(true);

            try {
                const canvas = await generateQRCanvas(data, {
                    errorCorrectionLevel: errorCorrectionLevel || 'M',
                    width: size,
                    margin: 2,
                    color: {
                        dark: fgColor || '#000000',
                        light: bgColor || '#FFFFFF'
                    }
                });

                setQrCanvas(canvas);
            } catch (error) {
                console.error('Error generating QR code:', error);
            } finally {
                setIsGenerating(false);
            }
        };

        generateQR();
    }, [data, fgColor, bgColor, errorCorrectionLevel, size]);

    useEffect(() => {
        if (qrCanvas && canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            const canvas = canvasRef.current;

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw QR code
            ctx.drawImage(qrCanvas, 0, 0, size, size);

            // Apply gradient if enabled
            if (useGradient && gradientColor2) {
                // Create a temporary canvas to get the QR pattern
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = size;
                tempCanvas.height = size;
                const tempCtx = tempCanvas.getContext('2d');
                tempCtx.drawImage(qrCanvas, 0, 0, size, size);

                // Get image data to preserve QR pattern
                const imageData = tempCtx.getImageData(0, 0, size, size);

                // Clear main canvas and draw gradient
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Create gradient based on direction
                let gradient;
                const dir = gradientDirection || 'to right';

                if (dir === 'to right') {
                    gradient = ctx.createLinearGradient(0, 0, size, 0);
                } else if (dir === 'to left') {
                    gradient = ctx.createLinearGradient(size, 0, 0, 0);
                } else if (dir === 'to bottom') {
                    gradient = ctx.createLinearGradient(0, 0, 0, size);
                } else if (dir === 'to top') {
                    gradient = ctx.createLinearGradient(0, size, 0, 0);
                } else if (dir === 'to bottom right') {
                    gradient = ctx.createLinearGradient(0, 0, size, size);
                } else if (dir === 'to bottom left') {
                    gradient = ctx.createLinearGradient(size, 0, 0, size);
                } else if (dir === 'to top right') {
                    gradient = ctx.createLinearGradient(0, size, size, 0);
                } else if (dir === 'to top left') {
                    gradient = ctx.createLinearGradient(size, size, 0, 0);
                } else {
                    gradient = ctx.createLinearGradient(0, 0, size, 0);
                }

                gradient.addColorStop(0, fgColor || '#000000');
                gradient.addColorStop(1, gradientColor2);

                // Fill with gradient
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, size, size);

                // Use destination-in to keep only QR pattern
                ctx.globalCompositeOperation = 'destination-in';
                ctx.putImageData(imageData, 0, 0);
                ctx.globalCompositeOperation = 'source-over';

                // Draw background
                ctx.globalCompositeOperation = 'destination-over';
                ctx.fillStyle = bgColor || '#FFFFFF';
                ctx.fillRect(0, 0, size, size);
                ctx.globalCompositeOperation = 'source-over';
            }

            // Draw logo if provided
            if (logoImage) {
                const img = new Image();
                img.onload = () => {
                    const logoSizePixels = (size * (logoSize || 20)) / 100;
                    const x = (size - logoSizePixels) / 2;
                    const y = (size - logoSizePixels) / 2;

                    // Draw white background for logo
                    if (logoPadding) {
                        const padding = logoPadding;
                        ctx.fillStyle = bgColor || '#FFFFFF';
                        ctx.fillRect(
                            x - padding,
                            y - padding,
                            logoSizePixels + padding * 2,
                            logoSizePixels + padding * 2
                        );
                    }

                    // Apply opacity for logo
                    ctx.globalAlpha = logoOpacity / 100;

                    // Draw logo
                    ctx.drawImage(img, x, y, logoSizePixels, logoSizePixels);

                    // Reset opacity
                    ctx.globalAlpha = 1.0;
                };
                img.src = logoImage;
            }
        }
    }, [qrCanvas, logoImage, logoSize, logoPadding, logoOpacity, size, bgColor, useGradient, gradientColor2, gradientDirection, fgColor]);

    return (
        <div className="qr-preview-container">
            <div className="qr-preview-wrapper">
                {isGenerating && (
                    <div className="qr-loading">
                        <div className="qr-spinner"></div>
                        <p>Generating QR Code...</p>
                    </div>
                )}

                {!data || data.trim() === '' ? (
                    <div className="qr-placeholder">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                            <rect x="14" y="14" width="7" height="7" rx="1" />
                        </svg>
                        <p>Enter data to generate QR code</p>
                    </div>
                ) : (
                    <canvas
                        ref={canvasRef}
                        width={size}
                        height={size}
                        className="qr-canvas"
                        style={{
                            opacity: isGenerating ? 0.5 : 1,
                            borderRadius: cornerStyle === 'rounded' ? '12px' : cornerStyle === 'extra-rounded' ? '24px' : '4px'
                        }}
                    />
                )}
            </div>

            {data && data.length > 500 && (
                <div className="qr-warning">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    <span>Large data may affect scannability</span>
                </div>
            )}
        </div>
    );
});

QRPreview.displayName = 'QRPreview';

export default QRPreview;
