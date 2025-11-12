# PinchPalette 🎨👌

**Control colors with your hands - no touch required.**

PinchPalette is an interactive web application that transforms hand gestures into an intuitive color selection interface. Using TensorFlow.js and MediaPipe Hands, it tracks your hand movements in real-time, letting you navigate with your index finger and select colors with a pinch gesture.

Perfect for touchless interfaces, accessibility applications, presentations, or just having fun with computer vision!

## ✨ Features

- **Real-time Hand Tracking** - Detects 21 hand landmarks with high precision
- **Intuitive Navigation** - Point with your index finger to move the cursor anywhere on screen
- **Pinch to Select** - Touch thumb and index finger together to activate color selection
- **Visual Feedback** - Live hand skeleton visualization and dynamic cursor states
- **8 Color Palette** - Beautiful color options arranged in a circular layout
- **Smooth Interactions** - Interpolated cursor movement and hover effects
- **No Installation** - Runs entirely in the browser using CDN libraries

## 🚀 Quick Start

1. **Open** `index.html` in a modern web browser (Chrome recommended)
2. **Allow** camera access when prompted
3. **Wait** for the AI model to load (~2-3 seconds)
4. **Point** with your index finger to control the cursor
5. **Hover** over color buttons to preview
6. **Pinch** (touch thumb + index finger) while hovering to change colors

That's it! No installation, no dependencies to manage.

## 🔧 Technical Stack

| Technology             | Purpose                       |
| ---------------------- | ----------------------------- |
| **TensorFlow.js**      | Machine learning framework    |
| **MediaPipe Hands**    | Hand landmark detection model |
| **Vanilla JavaScript** | Core application logic        |
| **HTML5 Canvas**       | Hand skeleton visualization   |
| **CSS3**               | UI styling and animations     |
| **WebRTC**             | Camera access                 |

### How It Works

1. **Camera Input** - Captures video stream using WebRTC API
2. **Hand Detection** - MediaPipe Hands model identifies hand landmarks (21 points per hand)
3. **Gesture Recognition** - Calculates distance between thumb tip and index finger tip
4. **Cursor Mapping** - Maps index finger position from camera space to screen coordinates
5. **Interaction** - Detects cursor proximity to buttons and triggers color changes on pinch

### Project Structure

```
PinchPalette/
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # Hand detection logic
├── package.json    # Project metadata
└── README.md       # Documentation
```

## Browser Compatibility

- ✅ Chrome/Chromium (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari (may require HTTPS)

**Note:** Camera access requires HTTPS in production or localhost for development.

## Customization

### Adding More Colors

Edit the `index.html` file and add more buttons with different `data-color` values:

```html
<button
  class="color-btn"
  data-color="#YOUR_COLOR"
  style="background-color: #YOUR_COLOR;"
></button>
```

### Adjusting Pinch Sensitivity

In `script.js`, modify the `pinchThreshold` value (line ~171):

```javascript
const pinchThreshold = 40; // Lower = more sensitive, Higher = less sensitive
```

### Camera Position/Size

Modify the `.camera-container` styles in `style.css` to reposition or resize the camera feed.

## Troubleshooting

### Camera Not Working

- Ensure camera permissions are granted
- Try accessing via HTTPS or localhost
- Check if another application is using the camera

### Model Loading Slowly

- The first load downloads the model (~9MB)
- Subsequent loads use browser cache
- Ensure stable internet connection

### Gestures Not Detected

- Ensure good lighting
- Keep hand clearly visible in camera
- Try adjusting the pinch threshold in code

## 🎯 Use Cases

- **Touchless Kiosks** - Public displays where hygiene is important
- **Accessibility** - Alternative input method for users with limited mobility
- **Presentations** - Control slides or visuals without touching devices
- **Art Installations** - Interactive exhibits and digital art
- **Proof of Concept** - Foundation for more complex gesture-based applications
- **Education** - Teaching computer vision and gesture recognition

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Add new gestures (peace sign, thumbs up, etc.)
- Implement more color palettes
- Add sound effects
- Create different interaction modes
- Improve performance

## 📄 License

MIT License - Feel free to use, modify, and distribute!

---

**Built with ❤️ using TensorFlow.js and MediaPipe**
