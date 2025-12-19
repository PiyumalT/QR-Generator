// Query parameter utilities for URL-based configuration

/**
 * Parse URL query parameters and return QR configuration
 */
export const parseQueryParams = () => {
    const params = new URLSearchParams(window.location.search);

    const config = {};

    // QR Data
    if (params.has('data')) {
        config.data = decodeURIComponent(params.get('data'));
    }

    // Colors
    if (params.has('fg') || params.has('fgColor')) {
        const fg = params.get('fg') || params.get('fgColor');
        config.fgColor = `#${fg.replace('#', '')}`;
    }

    if (params.has('bg') || params.has('bgColor')) {
        const bg = params.get('bg') || params.get('bgColor');
        config.bgColor = `#${bg.replace('#', '')}`;
    }

    // Error correction level
    if (params.has('errorCorrection') || params.has('ec')) {
        const ec = (params.get('errorCorrection') || params.get('ec')).toUpperCase();
        if (['L', 'M', 'Q', 'H'].includes(ec)) {
            config.errorCorrectionLevel = ec;
        }
    }

    // Dot style
    if (params.has('dotStyle')) {
        const dotStyle = params.get('dotStyle');
        if (['square', 'rounded', 'circular'].includes(dotStyle)) {
            config.dotStyle = dotStyle;
        }
    }

    // Corner style
    if (params.has('cornerStyle')) {
        const cornerStyle = params.get('cornerStyle');
        if (['square', 'rounded', 'extra-rounded'].includes(cornerStyle)) {
            config.cornerStyle = cornerStyle;
        }
    }

    // Preset
    if (params.has('preset')) {
        config.preset = params.get('preset');
    }

    // Size
    if (params.has('size')) {
        const size = parseInt(params.get('size'), 10);
        if (!isNaN(size) && size > 0) {
            config.size = size;
        }
    }

    // Embed mode
    if (params.has('embed')) {
        config.embedMode = params.get('embed') === 'true' || params.get('embed') === '1';
    }

    return config;
};

/**
 * Generate URL with current configuration
 */
export const generateShareUrl = (config) => {
    const params = new URLSearchParams();

    if (config.data) {
        params.set('data', encodeURIComponent(config.data));
    }

    if (config.fgColor && config.fgColor !== '#000000') {
        params.set('fg', config.fgColor.replace('#', ''));
    }

    if (config.bgColor && config.bgColor !== '#FFFFFF') {
        params.set('bg', config.bgColor.replace('#', ''));
    }

    if (config.errorCorrectionLevel && config.errorCorrectionLevel !== 'M') {
        params.set('ec', config.errorCorrectionLevel);
    }

    if (config.dotStyle && config.dotStyle !== 'square') {
        params.set('dotStyle', config.dotStyle);
    }

    if (config.cornerStyle && config.cornerStyle !== 'square') {
        params.set('cornerStyle', config.cornerStyle);
    }

    if (config.preset) {
        params.set('preset', config.preset);
    }

    const queryString = params.toString();
    const baseUrl = window.location.origin + window.location.pathname;

    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
};

/**
 * Generate embed code for iframe
 */
export const generateEmbedCode = (config, width = 400, height = 400) => {
    const url = generateShareUrl({ ...config, embed: true });
    return `<iframe src="${url}&embed=true" width="${width}" height="${height}" frameborder="0"></iframe>`;
};

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            document.body.removeChild(textArea);
            return true;
        } catch (err) {
            document.body.removeChild(textArea);
            return false;
        }
    }
};
