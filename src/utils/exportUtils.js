import { saveAs } from 'file-saver';

/**
 * Export QR code as SVG file
 */
export const exportAsSVG = (svgElement, filename = 'qrcode') => {
    try {
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        saveAs(blob, `${filename}.svg`);
        return true;
    } catch (error) {
        console.error('Error exporting SVG:', error);
        return false;
    }
};

/**
 * Export QR code as PNG file
 */
export const exportAsPNG = (canvas, filename = 'qrcode', scale = 1) => {
    try {
        canvas.toBlob((blob) => {
            saveAs(blob, `${filename}.png`);
        }, 'image/png');
        return true;
    } catch (error) {
        console.error('Error exporting PNG:', error);
        return false;
    }
};

/**
 * Convert SVG to Canvas for PNG export
 */
export const svgToCanvas = (svgElement, width, height, scale = 1) => {
    return new Promise((resolve, reject) => {
        try {
            const canvas = document.createElement('canvas');
            const scaledWidth = width * scale;
            const scaledHeight = height * scale;

            canvas.width = scaledWidth;
            canvas.height = scaledHeight;

            const ctx = canvas.getContext('2d');
            const svgData = new XMLSerializer().serializeToString(svgElement);
            const img = new Image();

            img.onload = () => {
                ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight);
                resolve(canvas);
            };

            img.onerror = (error) => {
                reject(error);
            };

            const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);
            img.src = url;
        } catch (error) {
            reject(error);
        }
    });
};

/**
 * Export QR code from SVG as PNG with custom resolution
 */
export const exportSVGAsPNG = async (svgElement, filename = 'qrcode', resolution = 1024) => {
    try {
        const bbox = svgElement.getBBox();
        const scale = resolution / Math.max(bbox.width, bbox.height);

        const canvas = await svgToCanvas(svgElement, bbox.width, bbox.height, scale);

        canvas.toBlob((blob) => {
            saveAs(blob, `${filename}.png`);
        }, 'image/png');

        return true;
    } catch (error) {
        console.error('Error exporting PNG from SVG:', error);
        return false;
    }
};

/**
 * Get data URL from canvas
 */
export const canvasToDataURL = (canvas, type = 'image/png', quality = 1.0) => {
    return canvas.toDataURL(type, quality);
};

/**
 * Download data URL as file
 */
export const downloadDataURL = (dataURL, filename) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataURL;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
