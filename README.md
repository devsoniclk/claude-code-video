# 🎬 Claude Code Video Generator (Remotion + React)

> **High-Performance Programmatic Video Generation Engine** built with React 19, TypeScript, Remotion 4.0, and Chromium Headless rendering.

This project embodies the exact paradigm used by **Claude Code** and modern AI video agents: generating frame-accurate, fluid cinematic videos entirely through code without manual timelines or drag-and-drop video editing software.

---

## 📽️ Demo Video Rendered

A sample cinematic video has been compiled and rendered using this repository:
- **Location**: [`out/cinematic_trailer.mp4`](./out/cinematic_trailer.mp4)
- **Resolution**: 1920 × 1080 (Full HD, 2.39:1 Anamorphic Letterbox)
- **Frame Rate**: 30 FPS (300 frames, 10.0s duration)
- **Codec**: H.264 (AAC Audio compatible)

---

## 🧠 How Claude Makes Cool Videos Using Code

Claude does not output raw video pixel files directly from its LLM weights. Instead, it acts as a **Creative Director and Code Architect**:

```
Natural Language Prompt / Storyboard
               │
               ▼
   Scene & Timing Architecture (Remotion <Sequence>)
               │
               ▼
   Spring Physics & Deterministic Interpolations
   (mass, damping, stiffness, Easing.bezier)
               │
               ▼
   Component Library Assembly
   (3D perspective tilts, kinetic typography, HUD charts, SVG paths)
               │
               ▼
   Headless Chromium & FFmpeg Compilation
               │
               ▼
       Ultra-HD MP4 Video
```

### Core Engineering Principles
1. **Frame Determinism (`useCurrentFrame()`)**: Every visual element derives its state strictly from `frame` and `fps`. Never use CSS `transition` or `keyframes` (which desync across frames); use Remotion's `interpolate()` and `spring()` functions.
2. **Spring Physics over Linear Timing**: Natural animations use physical spring simulations:
   ```tsx
   const entrance = spring({
     frame,
     fps,
     config: { damping: 14, mass: 0.8, stiffness: 90 },
   });
   ```
3. **Staggered Reveals**: Letters and metrics calculate individual offsets (`frame - index * 6`) to create kinetic typography.
4. **Dynamic Data Motion Graphics**: Charts reveal dynamically via SVG `strokeDasharray` and `strokeDashoffset` driven by frame progression.
5. **3D Perspective Camera**: Pure CSS 3D transforms (`perspective(1200px) rotateX(...) rotateY(...) scale(...)`) simulating a moving camera rig.

---

## 🚀 Quickstart

### 1. Get the code and install dependencies
```bash
git clone https://github.com/devsoniclk/claude-code-video.git
cd claude-code-video
npm install
```

### 2. Preview in Remotion Studio (Interactive Timeline & Scrubbing)
```bash
npm run remotion
```
Scrub frames, inspect timings, and test variations live in your browser.

### 3. Render MP4 Video via CLI
```bash
npx remotion render src/remotion/index.ts CinematicTrailer out/cinematic_trailer.mp4
```

### 4. Launch the AI Prompt-to-Video Web Studio
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to type natural language prompts and watch the engine compile code into animated video previews in real time.

The generate route spends your `OPENAI_API_KEY`, so it checks every request before calling the model: prompts, code and history are size limited, at most four images are accepted, and images must be inline PNG, JPEG, WebP or GIF data URLs (plain URLs are refused so the server never fetches an address a caller chose). The limits live in `src/helpers/generate-request.ts`. The render progress route only looks up Remotion's own `remotionlambda-` buckets.

---

## 📂 Project Architecture

```
claude-code-video/
├── src/
│   ├── remotion/
│   │   ├── Cinematic/
│   │   │   ├── Background.tsx        # 3D perspective floor grid & particle bokeh
│   │   │   ├── Scene1Hook.tsx        # Kinetic typography & anamorphic flare
│   │   │   ├── Scene2Terminal.tsx    # 3D Holographic IDE code compiler
│   │   │   ├── Scene3Metrics.tsx     # HUD telemetry & animated SVG growth charts
│   │   │   ├── Scene4Finale.tsx      # Radiant emblem climax & credits
│   │   │   └── CinematicTrailer.tsx  # Master 10s composition sequence
│   │   ├── Root.tsx                  # Remotion composition registry
│   │   ├── DynamicComp.tsx           # Runtime AI code interpreter
│   │   └── compiler.ts               # In-browser Babel/React compiler
│   ├── app/                          # Next.js 16 Web Studio & API routes
│   ├── components/                   # Monaco editor, player controls, canvas
│   └── skills/                       # Prompt-to-motion agent skill files
├── out/
│   └── cinematic_trailer.mp4         # Rendered 1080p cinematic video
├── remotion.config.ts                # Chromium renderer configuration
└── package.json
```

---

## 🛠️ Stack
- **Framework**: [Remotion 4.0](https://www.remotion.dev)
- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4
- **Code Editor**: Monaco Editor
- **Renderer**: Google Chrome Headless + FFmpeg

---

*Engineered by **Forge** for **Lakshitha Dananjaya (@devsoniclk)**.*
