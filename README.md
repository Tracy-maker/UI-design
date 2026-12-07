# UI Design Studio

An interactive UX and interface design showcase built around a floral shopping concept. The project combines original screen designs, an interactive shopping prototype and a small 3D garden experience.

## Architecture

React coordinates the gallery, shopping flow and UX case study. React Three Fiber renders the interactive 3D models, while local state manages product selection and the demo shopping bag. A separate Web Audio module provides optional garden music.

```mermaid
flowchart TD
    U[Visitor] --> R[React interface]
    R --> G[Original screen gallery]
    R --> X[UX case study]
    R --> P[Shopping prototype]
    P --> C[Local catalogue and cart state]
    R --> S[3D garden]
    S --> T[React Three Fiber and Three.js]
    R --> M[Optional Web Audio]
```

## Main features

- Original mobile interface designs and screen gallery.
- Interactive bouquet discovery, product details and demo cart.
- UX research plan, customer journey and proposed usability tests.
- Animated flower and garden models with interactive controls.

The UX research and validation activities are proposed, not completed user research. The shopping flow is a prototype with no live checkout.

## Project structure

| Directory or file | Responsibility |
| --- | --- |
| `src/App.jsx` | Showcase layout and scene orchestration |
| `src/components/` | Gallery, UX case study and shopping prototype |
| `src/components/models/` | Interactive 3D models |
| `src/gardenMusic.js` | Procedural garden audio |
| `src/garden.css` | Visual layout and responsive styling |

**Technology:** React, Vite, Three.js, React Three Fiber, Tailwind CSS and Web Audio API.

## Getting started

```bash
npm ci
npm run dev
```

Use `npm run build` to create a production build. The expanded [Flower Shop demo](https://yings-flower-shop.vercel.app/) is maintained as a separate application.
