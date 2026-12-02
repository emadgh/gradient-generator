# Chroma Studio — Online Gradient & Texture Generator

Chroma Studio is a browser-based gradient maker and procedural texture generator for designers, developers, and digital artists. Create multi-color mesh gradients, grainy backgrounds, noise textures, and geometric patterns with a live visual editor, then export high-resolution images or Base64 CSS backgrounds. No backend or account is required.

![Chroma Studio gradient and texture generator interface with draggable mesh color points, film grain controls and live preview](assets/screenshot.webp)

## Quick start

Download or clone this repository and open `index.html` in a modern browser. For the self-contained offline version, open `dist/index.html`.

```bash
git clone https://github.com/emadgh/gradient-generator.git
cd gradient-generator
npm run dev
```

Open http://localhost:8080. The development server requires Python 3; Node.js 18+ runs the build script. No npm dependencies are required for the native editor.

## Features

- **Mesh gradient generator:** up to 32 draggable color points with individual color, radius, strength, softness and flow distortion.
- **Multi-stop gradients:** mesh/freeform, linear, radial and solid modes.
- **Procedural texture generator:** film grain, organic noise, paper, clouds, fibers, dither, halftone, grid, scanlines, crosshatch, waves, speckles and scratches.
- **Layered texture editor:** up to 12 layers, opacity, blend modes, adjustable parameters, ordering and seed-based regeneration.
- **Color palette tools:** built-in presets and random palette generation.
- **Image export:** PNG, JPEG and WebP, up to 4096 × 4096 pixels; export a gradient, texture or combined composition.
- **Base64 and CSS export:** generate raster data URLs for CSS backgrounds, or download the code as text.
- **Project workflow:** JSON import/export, undo/redo, aspect-ratio presets and a live preview.
- **Privacy:** rendering happens locally in the browser; no image uploads are needed.

## How to create a grainy gradient background

1. Choose a gradient type and add color points.
2. Drag points on the artboard and adjust colors, radius and strength.
3. Add Film grain or another procedural texture from Quick Textures.
4. Tune opacity, scale and blend mode, then choose output dimensions.
5. Export the image or copy its Base64/CSS data URL.

Use Chroma for website backgrounds, landing page hero sections, UI design, posters, wallpapers, social graphics, branding and generative art.

## Export formats

| Format | Use case |
| --- | --- |
| PNG | Lossless backgrounds and transparent textures |
| JPEG | Compact opaque images |
| WebP | Web-optimized raster backgrounds |
| Base64 / CSS data URL | Embed the rendered image in CSS or HTML |
| JSON | Save editable project parameters |

The CSS export embeds the rendered raster, not an approximation using native CSS gradients. Texture-only output uses normal alpha compositing because blend modes depend on an underlying gradient. JPEG does not support transparent texture-only export. Preview grain may differ slightly at full resolution.

## Architecture

Chroma uses a modular adapter registry and Canvas 2D compositor rather than coupling texture algorithms to the interface.

```text
gradient-generator/
├── index.html          # Application shell
├── src/
│   ├── core.js         # Adapter registry, noise and compositing
│   ├── adapters.js     # Gradient and texture renderers
│   ├── app.js          # Editor state, history, UI and export
│   └── style.css       # Interface styles
├── assets/
│   └── screenshot.webp
├── dist/
│   └── index.html      # Standalone offline build
├── build.mjs
└── package.json
```

```mermaid
flowchart LR
    UI[Editor] --> State[Project state]
    State --> Registry[Adapter registry]
    Registry --> G[Gradient adapters]
    Registry --> T[Texture adapters]
    G --> C[Canvas compositor]
    T --> C
    C --> P[Live preview]
    C --> E[Image and code export]
```

### Adding a texture adapter

Register a texture in `src/adapters.js` before the application starts. Parameter schemas generate the editor controls and integrate with thumbnails and export.

```js
ChromaStudio.register('texture', {
  id: 'my-texture',
  name: 'My texture',
  icon: '◇',
  params: [
    { key: 'size', label: 'Size', type: 'range', min: 1, max: 20, step: 1, default: 8 }
  ],
  render(ctx, w, h, params, env) {
    ctx.fillStyle = '#888888';
    const step = Math.max(1, params.size * Math.min(w, h) / 900);
    for (let x = 0; x < w; x += step) ctx.fillRect(x, 0, 1, h);
  }
});
```

The renderer receives the seed, engine and layer via `env`. Layer opacity and blend modes are handled by the compositor. Gradient adapters use `render(ctx, w, h, state)` and may require corresponding selector/UI changes.

## Technology and optional libraries

- HTML, CSS, vanilla JavaScript and Canvas 2D.
- [simplex-noise](https://github.com/jwagner/simplex-noise.js) 2.4.0 — optional organic noise.
- [chroma.js](https://github.com/gka/chroma.js) 2.4.2 — optional coordinated palettes.
- [Patternomaly](https://github.com/ashiguruma/patternomaly) 1.3.2 — optional geometric patterns.

The native engine is offline-first. Enable optional packages in the editor to request pinned CDN versions; these integrations require internet access and have native fallbacks. CDN integration has not been verified in the offline test environment.

## Build and deploy

```bash
npm run build
```

The build produces `dist/index.html` without a bundler or package installation. Deploy that file to any static web host, including GitHub Pages, Netlify or Cloudflare Pages. Alternatively, publish the repository root with its `src/` directory intact.

## FAQ

**Can I make a gradient with more than two colors?** Yes. Add multiple color points to create a freeform mesh or multi-stop gradient.

**Can I generate transparent noise textures?** Yes. Choose texture-only export and PNG or WebP.

**Can I use the gradient on a website?** Yes. Download an image or copy the generated CSS data URL into your stylesheet.

**Does Chroma work offline?** Yes, with the native engine. The optional CDN integrations require a network connection.

**Do I need to upload images?** No. Procedural textures and gradients are rendered in the browser.

## Contributing

Suggestions, bug reports and new adapter ideas are welcome via [GitHub Issues](https://github.com/emadgh/gradient-generator/issues). Include reproducible steps and the browser version when reporting a problem.

## License

No license has been specified yet. Check with the repository owner before redistributing or reusing the source.
