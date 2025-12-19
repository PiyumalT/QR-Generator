import QRCode from 'qrcode';

/**
 * Generate QR code data URL
 */
export const generateQRCode = async (text, options = {}) => {
    const defaultOptions = {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 1,
        width: 512,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        }
    };

    const mergedOptions = {
        ...defaultOptions,
        ...options,
        color: {
            ...defaultOptions.color,
            ...(options.color || {})
        }
    };

    try {
        const dataUrl = await QRCode.toDataURL(text, mergedOptions);
        return dataUrl;
    } catch (error) {
        console.error('Error generating QR code:', error);
        throw error;
    }
};

/**
 * Generate QR code as canvas element
 */
export const generateQRCanvas = async (text, options = {}) => {
    const canvas = document.createElement('canvas');

    const defaultOptions = {
        errorCorrectionLevel: 'M',
        margin: 1,
        width: 512,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        }
    };

    const mergedOptions = {
        ...defaultOptions,
        ...options,
        color: {
            ...defaultOptions.color,
            ...(options.color || {})
        }
    };

    try {
        await QRCode.toCanvas(canvas, text, mergedOptions);
        return canvas;
    } catch (error) {
        console.error('Error generating QR canvas:', error);
        throw error;
    }
};

/**
 * Generate QR code matrix data (for custom rendering)
 */
export const generateQRMatrix = async (text, options = {}) => {
    const defaultOptions = {
        errorCorrectionLevel: 'M',
        margin: 0
    };

    const mergedOptions = {
        ...defaultOptions,
        ...options
    };

    try {
        // Use QRCode library to generate segments
        const segments = QRCode.create(text, mergedOptions);
        return segments;
    } catch (error) {
        console.error('Error generating QR matrix:', error);
        throw error;
    }
};

/**
 * Validate QR code data
 */
export const validateQRData = (data) => {
    if (!data || typeof data !== 'string') {
        return { valid: false, error: 'Data must be a non-empty string' };
    }

    if (data.length === 0) {
        return { valid: false, error: 'Data cannot be empty' };
    }

    // Check maximum length (varies by error correction level)
    // For alphanumeric with error correction L, max is ~4296 characters
    if (data.length > 4000) {
        return {
            valid: false,
            error: 'Data is too long. Maximum recommended length is 4000 characters.'
        };
    }

    return { valid: true };
};

/**
 * Get recommended error correction level based on logo usage
 */
export const getRecommendedErrorCorrection = (hasLogo, logoSize = 20) => {
    if (!hasLogo) {
        return 'M'; // Medium (15% recovery)
    }

    if (logoSize > 25) {
        return 'H'; // High (30% recovery)
    }

    if (logoSize > 15) {
        return 'Q'; // Quartile (25% recovery)
    }

    return 'M';
};

/**
 * Calculate optimal QR size based on data length
 */
export const calculateOptimalSize = (dataLength) => {
    if (dataLength < 50) return 256;
    if (dataLength < 200) return 384;
    if (dataLength < 500) return 512;
    if (dataLength < 1000) return 768;
    return 1024;
};
