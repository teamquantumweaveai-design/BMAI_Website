# Local preview status — 3 December 2026

Preview: http://127.0.0.1:5180/

## Implemented
- Lenis smooth wheel scrolling, natural touch scrolling, keyboard-safe anchors and reduced-motion fallback.
- Full-viewport story scrubbing through the three user-supplied Flow scenes, with chapter navigation, a full-film dialog and captions.
- A distinct editorial opening using the supplied artwork and original realtime Three.js data ribbons. The reused autoplay hero video was removed at the user's request.
- Seven large program chapters, each with its own layered 3D artifact. Programs reveal sequentially. Sticky positioning is enabled only when the complete program content fits the viewport; mobile and reduced-motion views retain normal reading order.
- Horizontal capability slides, cursor-responsive depth, section artwork parallax, individual text/block reveals and shared-page hero artwork.
- All existing services, prices, programs, routes, company information and protected integrations retained.

## Pending user media
The user is generating a new opening transformation in Google Flow using the Intelligence Loom prompt. It should be one continuous shot suitable for scroll scrubbing. Set `src/experience/opening-scene.json` video to its prepared local path after receiving and inspecting it. Until then the opening intentionally uses the approved image and realtime effects. Do not restore the duplicated scene-2 autoplay background.

## Verification
- TypeScript and production build pass with `npm run build:local`.
- `npm run check:content` checks 187 original visible-copy passages plus protected content/integration sources against the cloned baseline.
- Desktop 1280×720 and 1440×900 and mobile 390×844 were inspected. No horizontal overflow observed in the latest layout. Mobile menu and lazy-loaded About page work. Program anchors, complete-card sizing, full-film playback and Escape dismissal were checked.
- Reduced motion disables Lenis, pinned program chapters and autoplay, and exposes the story as normal text.
- Frontend preview does not execute the repository's PHP endpoints. No live customer forms, payments, newsletter subscriptions or voice calls were submitted during checks.
- The repository's pre-existing `seo:check` command references a missing script; it is not reported as passing.

## Run locally
Use `npm run build:local` then `npm run preview:local` from this checkout. The local build skips copying identical public files, allowing an active Windows video preview to remain open during UI builds. Main `build` and `dev` scripts are retained.

No push, deployment or pull request was performed.

## Handoff alignment — 3 December 2026
Read BrandMint_AI_Website_Content_Handoff.docx. The document names navy/blue and mint/green but supplies no explicit hex codes. Implementation palette: navy #0B1730, blue #2458A6, mint #91EFC2, green #167958, paper #F5F7FB, text #14233F, supporting text #596B82. Updated structural surfaces throughout React pages and cinematic styles; retained supplied mint glass media. Homepage leads with the handoff headline, tagline, positioning and description; previous AI/Bangalore explanation remains accessible in an expandable detail. Original offers, prices, constants and integrations remain intact. Browser checks: desktop 1280 wide, mobile 390 wide, Solutions mobile; no horizontal overflow after layout settled, no browser errors. Pending replacement Flow opening video unchanged.

## Connected Business rebuild — 4 December 2026
Replaced the old layered backdrop system with connected-business.css and original live CSS 3D objects. Home presentation rebuilt and reordered; inner React page heroes have route-specific sculptures. Original constants, offers, prices and protected integrations unchanged. Six-step story uses the existing Business Growth approach, with scroll-controlled focus and pointer depth. Lenis retained. Logo strip renders each customer logo once; old generated media is unused. New human-led explainer image prompt supersedes the abstract worktable prompt; generated image/video still pending.

Verification: TypeScript/Vite local build and 187-passage/8-protected-source preservation pass. Desktop1280x720, tablet850x900 rail navigation, mobile390x844 home and Solutions checked. Chapter6 activates correctly, captions readable, all7 program panels present, selected automation card complete at409px tall. No horizontal overflow observed. Reduced motion disables Lenis and pinning and exposes all six steps. No browser console errors. Existing PHP/customer endpoints not submitted. No push/deployment/PR.

## Business story film + realtime 3D brand scene — 4 December 2026 (later)
**Video integration.** The source `Downloads/Animate_business_story_animation_6d253c1e_1080p.mp4` (native 1920×1080, 24 fps, 10 s, H.264 + AAC) was inspected frame by frame. It is one stable wide shot with four zones: consultation → workflow design → enquiry to record/follow-up/appointment → report review. The top ~30% is empty navy. Small generated UI glyphs remain imperfect (e.g. a garbled code on the chat bubble, nonsense labels on two cards).
Prepared in `public/experience/` (all native 1080p, nothing upscaled):
- `business-story-scrub-1080.mp4`: video only, CRF 15, keyframe every 4 frames, no B-frames, faststart, so scrolling back and forth seeks smoothly.
- `business-story-film-1080.mp4`: lossless remux of the source with its soundtrack, for the accessible player.
- `business-story-start-1920.webp` (poster), `business-story-complete-1920/1280.webp` (static/mobile/reduced-motion frame).
Moved out of `public/` into `work-media-review/`: the invalid interrupted 4K upscale (`INVALID-incomplete-…`, failed ffprobe: no moov atom) and the superseded GOP-6 scrub file. No native 4K source exists, so the site serves no 4K file and none is claimed. On high-DPI laptops the 1080p film is shown above its native pixel size; that cannot add detail.
`CinematicStory.tsx` now:
- **Desktop ≥800px:** a 430vh scroll track pins the film; scroll position eases `currentTime` forwards and back. The film is cropped only on empty navy (object-position 50% 79%). The active zone is lit by dimming the others (no blur). Captions, the six-step chips and chapter navigation (aligned to zone widths) are HTML outside the frame. Cursor depth moves only the HTML marker and caption; the video is never transformed.
- **Mobile/reduced motion:** the completed frame as a swipeable strip shown at about native pixel density, plus readable chapters.
- **Both:** "Watch the 10-second film" opens a native `<dialog>` player with controls and a text description. All six Business Growth steps are visible after the film.

**Realtime 3D brand scene (hero).** `BrandScene3D.tsx` (Three.js, lazy chunk) renders original geometry: a WhatsApp-style enquiry phone, website, marketing post, customer record, appointment calendar, task list and report. These arrive scattered, settle onto one navy platform, a mint route connects them, a message token travels it and the report bars rise. Cursor orbits the scene and scroll dollies the camera. Device-pixel-ratio rendering (≤2×), antialiasing, no bitmap textures or lettering. The existing pause button stops it. Reduced motion renders one static, assembled frame. The CSS objects are kept as a fallback if WebGL fails.

**Site-wide motion (`brand-3d.css`, `ExperienceEffects`).** Hero headline lines rise in 3D. Section h2s get a 3D reveal. Sections below the hero slide in with depth and settle flat (sticky sections excluded). Delegated cursor tilt with a mint highlight works on cards on every route; forms, video and sticky containers are excluded. Buttons pull slightly towards the cursor. The cursor ring grows over controls. Reduced motion and touch disable tilt, slides and magnets.

**Verification.** Local build and content preservation pass (187 passages / 8 protected sources).
- 1280×720: story pins; scrub reached 9.15 s at 92% and returned to 0.50 s at 5%; chapter state followed.
- 850×900: scrubbing works.
- 390×844: static strip, no overflow; hero scene renders.
- Full-page horizontal overflow sweep at 1280: none, after fixing an earlier 6px overflow caused by the slide tilt.
- Film dialog plays the 1080p film with audio.
- Media audit across 8 routes: only the logo and the new story media load; no old rejected media; no duplicates.
- No console errors.

Not verified: an actual `prefers-reduced-motion` emulation (the code paths were reviewed, not run), Safari/Firefox, low-end GPU performance. PHP endpoints, payments, voice, newsletter and forms were not exercised. No push, deployment or PR.

Next media: `docs/google-flow-media-prompts.md` has four Google Flow prompts, each with one placement.

## Hero rebuilt as a particle explainer — 4 December 2026 (latest)
The user said the hero 3D scene did not explain the business. It was removed (`BrandScene3D.tsx` deleted, with no remaining imports). The story film section was kept unchanged, as the user requested.
Following the user's Instagram reference (particles forming a shape beside sharp text; no copying of its look), `HeroParticles.tsx` renders 7,200 browser-drawn particles: scattered work → WhatsApp enquiry bubble → customer profile with check → calendar with booked slot → rising bar chart. Shapes are drawn in code, so they stay crisp at any DPR.
- **Desktop ≥900×600:** a 330vh pinned hero; scroll drives the morph forwards and back. A four-step HTML explainer sits beside it (enquiry, AI reply and lead capture, follow-ups and appointments, reporting), and the active step expands. The cursor turns the particle field and pushes nearby particles aside.
- **Mobile:** stacked layout, auto-cycling morph, all four steps readable.
- **Reduced motion:** the final shape, static.
All original hero copy, CTAs, links and stats retained (content check passes).
Verified at 1280×720 (pin, four shapes resolve, no console errors) and 390×844 (no overflow). The in-app browser pane was throttled to about 2 fps, so motion smoothness was not measured. Hero film prompt added as item 0 in `docs/google-flow-media-prompts.md`.

## Hero text animation + four Flow videos — 4 December 2026 (latest)
- **Hero:** a large stage headline now sits above the particle field. It changes with each scroll stage, words rise in 3D, and the key phrase is set in mint with an underline sweep. In the step list, the active step's left bar fills with scroll progress and its title gets an underline. Particles moved down to clear the headline. On mobile the headline sits under the shape.
- **New `AmbientVideo.tsx`:** muted loop that plays only on screen; pause/play button; reduced motion shows the poster until played. 1080p for ≥800px and 720p below (no upscales). Light cursor tilt on the frame.
- **Placements (one each):** home Who we serve (`who-we-serve-team`), Quantum Weave venture card (`venture-marketplace`, replacing the spinning icon; name and "Active Portfolio Venture" kept), home contact card (`contact-booking`), Academy hero via PageSculpture (`academy-workshop`).
- **Crops:** contact bottom 156px (burned hex labels); academy top 180px ("Bengaluru #0B17FB").
- **Remaining quality issues** are listed in `docs/google-flow-media-prompts.md`.
- **Fixed (existing before this change):** the Quantum Weave heading was white on a white card; the card is now navy.
- **Checks:** content check passes; 1280×720 home and Academy checked, no console errors; 390×844 shows no overflow and serves the 720p sources. The hero-section film is still pending from the user.

## Update — story text, Who we serve video (4 Dec 2026, home page only)
- Scope from now: home page only. Other pages are untouched in this update.
- Who we serve: replaced with `Three_people_working_in_office_6ae368b1_1080p.mp4` (no hex text; navy, mint, off-white). Light cool grade toward brand navy; 1080p CRF18, 720p CRF20, WebP posters. Previous version kept in `work-media-review/superseded-who-we-serve-team-v1/`. Tiny axis numbers (10/50/150) remain on the board.
- Story text over the film: larger, brighter body text on a raised navy panel with a mint edge. The key phrase in each chapter is marked in mint ("conversations, not tools" and so on); wording unchanged. Step chips are green with white text. Chapter nav and intro line are brighter.
- Story film NOT replaced: `Animate_business_story_animation_b2a4436e_1080p.mp4` still has the line rising from the floor into the phone, left-pointing arrows near the junction and looping arrows on the monitor, plus garbled text on the chat bubble. The current film stays until a clean one-direction version exists.
- Checks: build:local OK; check:content PASS 187/8; desktop 1440x860 verified; no console errors, no horizontal overflow.

## Update — brand colours only (4 Dec 2026, home page)
- Source: `BrandMint_AI_Website_Content_Handoff.docx`. It has no hex codes; page 17 says "navy/blue and mint/green accents". Its body text has no colour formatting; the styles are Word defaults. The site's palette in `handoff-theme.css` / `connected-business.css` implements that: Navy #0B1730, Blue #2458A6, Mint #91EFC2, Green #167958, Paper #F5F7FB, Text #14233F, Supporting #596B82.
- `brand-3d.css`: 20 off-palette shades I had added (blue-greys, extra navies, white, black shadows) now map to those seven colours (alpha variants for muted text and shadows). One Academy-only shadow line was left unchanged (home-page-only scope).
- Hero particles: the light-blue point colour #7FA8E6 is now brand Blue #2458A6 (mint and paper unchanged). Motion, shapes and layout unchanged.
- Ventures card: Text-navy to Navy gradient with a Blue edge (a Blue fill made the green subtitle hard to read).
- Checks: build:local OK; check:content PASS 187/8; desktop 1440x860 verified; no console errors, no horizontal overflow.

## Update — cursor effects (4 Dec 2026, home page only)
- Hero particles (`HeroParticles.tsx`): the shape now follows the cursor anywhere in the hero (±35° turn, slight sideways drift), with frame-rate-independent easing. Near the cursor, particles part, swirl, grow and brighten (Mint→Paper), with the field fading in and out smoothly. Touch is ignored; reduced motion stays still.
- New `HomeCursor.tsx`, mounted only from `Home.tsx` and portalled to `<body>`:
  - Behaviour: an exact dot plus an eased ring that stretches in the direction of travel. The ring grows and is pulled toward links and buttons, shows "Play" over brand videos and "Scroll" over the story film, and a click sends a ripple. A short trail follows the cursor.
  - Visibility: Mint on dark sections, Navy/Blue on light ones.
  - Where it is off: only for fine pointers without reduced motion. Text fields keep the system text cursor. The site-wide halo is hidden while it is active, and other pages are unchanged.
- Checked: build OK; content check PASS. In the browser, the cursor states (magnetic button, light tone, video label) are correct and there are no console errors. The pane runs at ~1 fps, so smoothness must be judged in a normal browser.

## Update — WhatsApp icon, 360° spin, logo colours (4 Dec 2026)
- Hero stage 1: the generic chat bubble is now a WhatsApp-style icon (ring, tail, handset); the small reply bubble with a tick below right is kept, matching the original layout. The particle colours stay as before (mint, blue, paper), as requested.
- All four particle shapes are sharper: 9,000 particles, 42% placed on outlines, less jitter, crisper dots.
- Cursor spin: moving the cursor sideways across the hero turns the shape a full 360° (one hero width ≈ one turn), with smooth easing. After about 1.3 s without movement it glides back to face front. Reduced motion stays still.
- Site palette now uses the BrandMint AI logo colours (`public/BrandMint_AI_Logo_Final.png`): blue #2458A6 → logo indigo #3423B8, light mint #91EFC2 and #77DCB0 → logo green #0ABC8D (175 values in 17 files under `src/`, including the footer, floating buttons and modals). Kept: navy backgrounds, and dark green #167958 for white-text buttons (white on #0ABC8D is too faint to read).
- Not changed: standalone HTML pages in `public/` (they have their own colours), and the hero particles (by request).
- Checks: build OK; content check PASS 187/8; home and About pages checked at 1280×800; no console errors.

## Update — Our Works palette on home, Problem chips, Who we serve, program images, new cursor (4 Dec 2026)
- Home page only: `src/experience/works-palette.css` (scoped with `:root:has(.editorial-home)`) and `src/pages/Home.tsx` classes now use the Our Works colours: night #101324, ink #15182e, violet #4230c5 (hover #5840ee), lavender #b2a1ff/#e9e5ff, mint #0bbb94, paper #fafbff, muted #62677e, line #e1e3ef. Buttons are Works-style violet (13px corners); the header and floating buttons on the home page are violet too. WhatsApp's own green button is unchanged. Other pages are unchanged.
- The Problem: chips have light text on a violet-navy glass card (they were dark text on dark).
- Who we serve: video removed; the chosen audience's details now fill that space (icon panel, title, description, contact link).
- Programs: each of the 7 programs has its own drawn illustration matching its heading (`ProgramVisual.tsx`).
- Cursor: the line trail is removed; a soft violet-to-mint glow follows the pointer, with a dot, a ring and a gentle click ripple.
- Quantum Weave venture video: new prompt in `docs/google-flow-media-prompts.md`; the current clip stays until the new one arrives.
- Build OK; content check PASS (187 passages, 8 files); no console errors.

## Update — own Quantum Weave film, new cursor (4 Dec 2026)
- Venture entity 01: the Flow clip is replaced by `src/experience/QuantumWeaveFilm.tsx`, a 12-second animation drawn in code. One order travels one way round the loop: communities → institutions → creators → suppliers → manufacturers → buyers, each woven into the Quantum Weave hub, with a caption per step. It has a pause button, pauses off-screen and is static for reduced motion. The film now takes 7 of 12 columns in the card. The old `venture-marketplace` files are still in `public/experience` but no longer used.
- Cursor: one white circle that inverts the colours under it (mix-blend difference), on a spring with slight overshoot, stretching as it moves; it grows into a lens over buttons and links (pulled to their centre) and shows Play / Scroll / Watch over films; a click squeezes it. The trail, glow and ring are removed.

## Update — Blog and WhatsApp pages themed, one logo everywhere, Explore details fix (4 Dec 2026)
- `/blog`: uses the site header and footer; dark Our Works hero with gradient emphasis, paper body, white cards, violet filters and buttons. Headings were dark on dark before; all text is now readable. Copy unchanged.
- `/whatsapp-automation-bangalore`: `WhatsAppAutomationBangalore.css` rewritten to the Our Works palette (dark hero, banner and closing section; light sections; violet buttons; lavender strip). Its "B" placeholder logo and chat avatar now use the real logo.
- Logo: new `src/components/ui/BrandWordmark.tsx`. "Brand" and "AI" are #3423B8, "Mint" is #0ABC8D, on a white chip with the logo mark, so the colours read on any header. Used in the site header, footer and WhatsApp page; the AI Workforce app's text logo uses the same colours. The standalone `public/` HTML pages are unchanged.
- Header "Inquiry Portal" and floating buttons are violet on Home, Blog and WhatsApp; other pages keep green.
- Fixed: "Explore details" links on the home capability cards spanned the full card width, so the cursor's magnetic pull dragged the lens to the middle of the card. The links are now only as wide as their text, and the pull applies only to compact controls, capped at 14px.

## Update — Quantum Growth Scan image (4 Dec 2026)
- Program card 01 has a new illustration in `ProgramVisual.tsx`: a dark panel with rising violet bars and a mint growth line ending in a big upward arrow. A scan beam sweeps left to right and a pulsing marker shows the opportunity it found, with 'GROWTH SCAN' and '▲ Growth' badges. Build OK.

## Update — program banner heading (4 Dec 2026)
- 'Not sure which program fits your current business stage?' was dark on dark: the global h1-h6 colour rule overrode its white class. Home-scoped fix in `works-palette.css`; the banner also uses the Works night background with violet and mint glow. No other white heading on the home page had this problem.

## Performance pass (2026-12-04)

Measured with headless Chrome, 1440x900, wheel scrolling through Lenis (already active site-wide via SmoothScroll).

| Page | Before (avg frame / slow frames) | After |
|---|---|---|
| Home | 45 ms / 631 | 17.3 ms / 13 |
| Solutions | 40.7 ms | 16.7 ms / 0 |
| Blog | 33 ms | 16.7 ms / 0 |
| About, WhatsApp, Contact | — | 16.7 ms / 0-1 |

Changes:
- Page themes use `html.page-home` / `html.page-works` (usePageClass) instead of `:root:has(...)` selectors.
- No CSS variables written on `<html>` or whole sections per scroll frame: hero progress via a ref, `--stage-fill`, `--story-progress`, `--look-x/y`, `--rail-progress` set only on the elements that read them; reading-progress bar uses a transform.
- Section entrances use IntersectionObserver + CSS transitions instead of per-frame measuring.
- Hero particles: no MSAA (dots are shader-smoothed), pixel ratio capped at 1.5.
- Removed backdrop blurs on the nav and problem chips (their backgrounds are 93-97% opaque, so they look the same).
- Card tilt handler runs at most once per frame; capabilities rail skips work while off-screen.
