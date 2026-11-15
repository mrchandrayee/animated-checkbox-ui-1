# Animated Checkbox UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-checkbox-ui-1/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the 26.57-second uploaded screen recording.

## Styles visible in the video

1. **Checkmark Draw** — animated cyan checkmark stroke.
2. **Neon Glow** — turquoise active background and glow.
3. **Slide Fill** — colored fill slides into the checkbox.
4. **Scale Pop** — selected checkbox scales up.
5. **Rotate** — selected checkbox rotates 180 degrees.
6. **Pulse** — selected checkbox briefly pulses.
7. **Border Grow** — bright blue border expands.
8. **Circle Morph** — square morphs into a circle.
9. **Ripple** — material-style ripple animation.
10. **Gradient Fill** — pink-to-cyan gradient active state.

The page reproduces the dark teal showcase, orange outer border, blue glowing title, preview cards and black CSS code panels. Each checkbox is independently interactive. The Copy CSS buttons copy the snippet for each animation.

## Visible CSS transcribed from the recording

### Checkmark Draw

```css
.draw::after {
  border: solid #00e5ff;
  transform: scale(0);
}

input:checked + .draw::after {
  transform: scale(1);
}
```

### Neon Glow

```css
input:checked + .glow {
  background: #00ffd0;
  box-shadow: 0 0 25px #00ffd0;
}
```

### Slide Fill

```css
.slide::after {
  left: -100%;
}

input:checked + .slide::after {
  left: 0;
}
```

### Scale Pop

```css
input:checked + .scale {
  transform: scale(1.2);
}
```

### Rotate

```css
input:checked + .rotate {
  transform: rotate(180deg);
}
```

### Pulse

```css
input:checked + .pulse {
  animation: pulse .45s;
}
```

### Border Grow

```css
input:checked + .border {
  border: 6px solid #00aaff;
}
```

### Circle Morph

```css
input:checked + .circle {
  border-radius: 50%;
}
```

### Ripple

```css
input:checked + .ripple::after {
  animation: ripple .45s;
}
```

### Gradient Fill

```css
input:checked + .gradient {
  background: linear-gradient(45deg, #ff0080, #00e5ff);
}
```

## Run locally

No install or build step is needed.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
animated-checkbox-ui/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The 10 animation names and the visible CSS declarations above were read from the screen recording. Supporting markup, complete styling, animation keyframes and copy-button behavior have been reconstructed into a working project; this is not the original creator's verbatim source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
