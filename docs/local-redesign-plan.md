# BrandMint AI local visual redesign

Build directly from the original repository on `design/brandmint-3d-local`. The user delegates creative decisions and explicitly requests implementation and local testing without a push.

## Direction
Graphite, porcelain and mint. Original glass-and-aluminum systems sculpture. Large editorial typography, clear existing service copy, compact navigation, tactile surfaces and restrained motion. An original 24-second cinematic shows scattered business inputs becoming connected systems and growth, using the existing BrandMint wording.

## Constraints
Keep constants, content, prices, packages, all routes and contact details intact. Preserve forms, newsletter, calendar, payment and voice integrations. Do not send customer enquiries during testing. Do not push, deploy or create a PR. Original repository content is authoritative. Existing public static pages remain available.

## Implementation
1. Add a reusable, lazy-loaded Three.js scene with glass slabs, routed data and a custom mint monogram. Stop rendering offscreen; support reduced motion, touch, WebGL failure and disposal.
2. Replace homepage hero presentation and add an accessible cinematic brand story player and chapter controls. Retain all existing homepage sections and their copy.
3. Refresh shared navigation and global presentation, including inner React pages, responsive typography, mint palette, surfaces, cursor halo and scroll reveals.
4. Generate original artwork and a real local WebM story film, including captions within the film and an HTML transcript. Keep all assets inside the repository.
5. Build; verify content preservation; test desktop/mobile navigation, film controls, pages, motion preferences, browser errors and overflow. Run local preview for user review.

## Checks
Compare all original homepage literal content and shared constants. Check desktop and mobile screenshots and keyboard navigation. Verify film metadata and playback. Run TypeScript/Vite production build and SEO check. External services need their existing configured environment and staging for end-to-end verification.
