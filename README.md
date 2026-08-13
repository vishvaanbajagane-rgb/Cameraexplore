# CAMERA // EXPLORE

A cinematic, scroll-driven 3D product site for a professional camera + photography studio, built with React, Vite, TypeScript, React Three Fiber, Drei, GSAP, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Structure

- `src/components/` — reusable 3D + UI primitives (CameraModel, ExplodedCamera, CameraScene, Navigation, CursorGlow, ScrollProgress, MagneticButton, PartLabel)
- `src/sections/` — the full scroll narrative (Hero, Explore, Anatomy, LensTransition, Gallery, BeforeAfter, Photographer, Services, FinalCTA, Contact, Footer)
- `src/hooks/` — scroll-progress tracking, lerped motion, mobile/reduced-motion detection, shutter sound
- `src/data/` — camera part definitions, gallery images/metadata, service list

## Notes

- The camera is built from primitive Three.js geometry (no external `.glb` required) but is structured in `CameraModel.tsx` / `ExplodedCamera.tsx` / `CameraPart.tsx` so a real `.glb`/`.gltf` model can be dropped in later with minimal changes.
- Below-the-fold sections are lazy-loaded via `React.lazy` + `Suspense` to keep the hero/3D first paint light.
- Reduced motion and mobile are both detected (`useReducedMotion`, `useIsMobile`) to simplify particle/3D effects on low-power devices.
- No backend, database, or auth — everything runs client-side, per spec.
