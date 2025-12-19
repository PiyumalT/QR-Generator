// URL compression utilities using LZ-based compression (client-side only)

/**
 * Compress a string using base64 encoding
 */
export const compressString = (str) => {
    if (!str) return '';

    try {
        const encoded = btoa(unescape(encodeURIComponent(str)));
        return encoded;
    } catch (e) {
        return str;
    }
};

/**
 * Decompress a string
 */
export const decompressString = (str) => {
    if (!str) return '';

    try {
        const decoded = decodeURIComponent(escape(atob(str)));
        return decoded;
    } catch (e) {
        return str;
    }
};

/**
 * Parse URL query parameters and return QR configuration
 */
export const parseQueryParams = () => {
    const params = new URLSearchParams(window.location.search);

    const config = {};

    // Check for compressed config
    if (params.has('c')) {
        try {
            const compressed = params.get('c');
            const decompressed = decompressString(compressed);
            const parsed = JSON.parse(decompressed);

            // Map shortened keys back to full keys
            if (parsed.d) config.data = parsed.d;
            if (parsed.t) config.dataType = parsed.t;
            if (parsed.fg) config.fgColor = `#${parsed.fg}`;
            if (parsed.bg) config.bgColor = `#${parsed.bg}`;
            if (parsed.g) config.useGradient = true;
            if (parsed.fg2) config.gradientColor2 = `#${parsed.fg2}`;
            if (parsed.gd) config.gradientDirection = parsed.gd;
            if (parsed.ec) config.errorCorrectionLevel = parsed.ec;
            if (parsed.ds) config.dotStyle = parsed.ds;
            if (parsed.cs) config.cornerStyle = parsed.cs;
            if (parsed.p) config.preset = parsed.p;
            if (parsed.logo) config.logoImage = parsed.logo; // base64 image
            if (parsed.logoS) config.logoSize = parsed.logoS;
            if (parsed.logoP) config.logoPadding = parsed.logoP;

            return config;
        } catch (e) {
            console.error('Error parsing compressed config:', e);
            // Fall through to try raw params
        }
    }

    // QR Data
    if (params.has('data')) {
        config.data = decodeURIComponent(params.get('data'));
    }

    // Data type
    if (params.has('type')) {
        config.dataType = params.get('type');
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

    // Gradient
    if (params.has('gradient')) {
        config.useGradient = params.get('gradient') === 'true' || params.get('gradient') === '1';
    }

    if (params.has('fg2')) {
        config.gradientColor2 = `#${params.get('fg2').replace('#', '')}`;
    }

    if (params.has('gdir')) {
        config.gradientDirection = decodeURIComponent(params.get('gdir'));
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

    // Logo image (base64)
    if (params.has('logo')) {
        config.logoImage = decodeURIComponent(params.get('logo'));
    }

    if (params.has('logoSize')) {
        config.logoSize = parseInt(params.get('logoSize'), 10);
    }

    if (params.has('logoPadding')) {
        config.logoPadding = parseInt(params.get('logoPadding'), 10);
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
 * Generate URL with current configuration (compressed)
 */
export const generateShareUrl = (config, useCompression = true) => {
    const baseUrl = window.location.origin + window.location.pathname;

    if (useCompression) {
        try {
            // Create a minimal config object
            const minConfig = {};
            if (config.data) minConfig.d = config.data;
            if (config.dataType && config.dataType !== 'text') minConfig.t = config.dataType;
            if (config.fgColor && config.fgColor !== '#000000') minConfig.fg = config.fgColor.replace('#', '');
            if (config.bgColor && config.bgColor !== '#FFFFFF') minConfig.bg = config.bgColor.replace('#', '');
            if (config.useGradient) {
                minConfig.g = 1;
                if (config.gradientColor2) minConfig.fg2 = config.gradientColor2.replace('#', '');
                if (config.gradientDirection) minConfig.gd = config.gradientDirection;
            }
            if (config.errorCorrectionLevel && config.errorCorrectionLevel !== 'M') minConfig.ec = config.errorCorrectionLevel;
            if (config.dotStyle && config.dotStyle !== 'square') minConfig.ds = config.dotStyle;
            if (config.cornerStyle && config.cornerStyle !== 'square') minConfig.cs = config.cornerStyle;
            if (config.preset) minConfig.p = config.preset;

            // Include logo as base64
            if (config.logoImage) {
                minConfig.logo = config.logoImage;
            }
            if (config.logoSize && config.logoSize !== 20) minConfig.logoS = config.logoSize;
            if (config.logoPadding && config.logoPadding !== 10) minConfig.logoP = config.logoPadding;

            const compressed = compressString(JSON.stringify(minConfig));
            return `${baseUrl}?c=${encodeURIComponent(compressed)}`;
        } catch (e) {
            console.error('Compression failed, using uncompressed URL:', e);
        }
    }

    // Fallback to uncompressed
    const params = new URLSearchParams();

    if (config.data) {
        params.set('data', encodeURIComponent(config.data));
    }

    if (config.dataType && config.dataType !== 'text') {
        params.set('type', config.dataType);
    }

    if (config.fgColor && config.fgColor !== '#000000') {
        params.set('fg', config.fgColor.replace('#', ''));
    }

    if (config.bgColor && config.bgColor !== '#FFFFFF') {
        params.set('bg', config.bgColor.replace('#', ''));
    }

    if (config.useGradient) {
        params.set('gradient', 'true');
        if (config.gradientColor2) {
            params.set('fg2', config.gradientColor2.replace('#', ''));
        }
        if (config.gradientDirection) {
            params.set('gdir', encodeURIComponent(config.gradientDirection));
        }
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

    // Include logo as base64
    if (config.logoImage) {
        params.set('logo', encodeURIComponent(config.logoImage));
    }

    if (config.logoSize && config.logoSize !== 20) {
        params.set('logoSize', config.logoSize.toString());
    }

    if (config.logoPadding && config.logoPadding !== 10) {
        params.set('logoPadding', config.logoPadding.toString());
    }

    const queryString = params.toString();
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
