# QR Code Generator

A fully client-side, highly customizable QR Code Generator built with React and Vite. Generate beautiful QR codes with extensive styling options, logo support, and export capabilities—all without requiring a backend server.

![QR Code Generator](https://img.shields.io/badge/React-19.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-7.2.4-purple) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Functionality
- **Real-Time Generation** - QR codes update instantly as you type
- **100% Client-Side** - No backend required, works completely offline
- **URL Query Parameters** - Configure QR codes via URL for easy sharing
- **Embed Support** - Iframe-ready for integration into other websites

### Visual Customization
- **Color Control** - Customize foreground and background colors
- **Dot Styles** - Choose from square, rounded, or circular dots
- **Corner Styles** - Square, rounded, or extra-rounded corners
- **Error Correction** - Four levels (L, M, Q, H) for different use cases
- **Quick Presets** - Six predefined styles (Minimal, Rounded, Bold, Gradient, Logo Friendly, Neon)

### Logo & Image Support
- **Center Logo** - Upload PNG, JPG, or SVG logos
- **Drag & Drop** - Easy file upload interface
- **Size Control** - Adjust logo size from 10% to 40%
- **Padding Options** - Add padding around logos for better scannability

### Export & Share
- **PNG Export** - Download with resolution control (256px - 2048px)
- **SVG Export** - Vector format for scalability
- **Share URL** - Generate shareable links with current configuration
- **Embed Code** - Copy iframe code for embedding

### UI/UX
- **Premium Design** - Modern aesthetics with glassmorphism and gradients
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Smooth Animations** - Polished transitions and hover effects
- **Visual Feedback** - Loading states, warnings, and success messages

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd QR-Generator

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173/`

## 📖 Usage

### Basic Usage

1. **Enter Data** - Type or paste your text, URL, or any data into the input field
2. **Customize** - Use the controls to adjust colors, styles, and error correction
3. **Add Logo** (Optional) - Upload an image to place in the center
4. **Export** - Download as PNG or SVG

### Quick Presets

Click any preset button to instantly apply a predefined style:
- **Minimal** - Clean black and white
- **Rounded** - Soft corners and dots
- **Bold** - High contrast for visibility
- **Gradient** - Modern gradient colors
- **Logo Friendly** - Optimized for center logos with high error correction
- **Neon** - Vibrant colors on dark background

### URL Parameters

Configure QR codes via URL query parameters:

```
http://localhost:5173/?data=Hello&fg=6366f1&bg=ffffff&ec=H&preset=rounded
```

**Supported Parameters:**
- `data` - QR code content (URL-encoded)
- `fg` - Foreground color (hex without #)
- `bg` - Background color (hex without #)
- `ec` - Error correction level (L, M, Q, H)
- `dotStyle` - Dot style (square, rounded, circular)
- `cornerStyle` - Corner style (square, rounded, extra-rounded)
- `preset` - Preset name (minimal, rounded, bold, gradient, logoFriendly, neon)
- `embed=true` - Enable embed mode

### Embedding

Use iframe to embed the QR generator:

```html
<iframe 
  src="http://localhost:5173/?data=YourData&embed=true" 
  width="400" 
  height="400" 
  frameborder="0">
</iframe>
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── QRPreview.jsx   # QR code display with logo overlay
│   ├── DataInput.jsx   # Text input with validation
│   ├── ColorPicker.jsx # Color selection controls
│   ├── StyleControls.jsx # Style customization
│   ├── PresetSelector.jsx # Quick style presets
│   ├── ImageUpload.jsx # Logo upload interface
│   └── ExportPanel.jsx # Export and share controls
├── utils/              # Utility functions
│   ├── qrGenerator.js  # QR generation logic
│   ├── queryParams.js  # URL parameter handling
│   ├── exportUtils.js  # Export functionality
│   └── presets.js      # Preset configurations
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles and design system
```

## 🎨 Design System

The application uses a comprehensive design system with:
- CSS custom properties for colors, spacing, and typography
- Consistent spacing scale (xs to 3xl)
- Border radius tokens for rounded corners
- Shadow system for depth
- Smooth transition timing
- Dark theme with vibrant accent colors

## 🔧 Technologies

- **React** (19.2.0) - UI framework
- **Vite** (7.2.4) - Build tool and dev server
- **QRCode** (1.5.4) - QR code generation library
- **File-saver** (2.0.5) - File download utility
- **Vanilla CSS** - Styling with CSS custom properties

## 📦 Building for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory, ready for deployment to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static web server

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 🙏 Acknowledgments

- QRCode.js library for client-side QR generation
- React team for the amazing framework
- Vite for the blazing-fast build tool

---

**Built with ❤️ using React and Vite**
