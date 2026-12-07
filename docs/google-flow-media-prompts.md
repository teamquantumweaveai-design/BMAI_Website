# Google Flow prompts — BrandMint AI brand media (4 December 2026)

Each prompt has **one** planned placement. Do not reuse a result elsewhere on the site.

## Rules for every generation
- Export at the **highest native resolution Flow offers**. If Flow's 4K is an upscale of a lower render, keep that label in the filename (e.g. `-2160-upscaled`). Do not call it native 4K.
- Fixed or very slow camera (locked tripod or gentle dolly). No fast moves, no motion blur, no shallow depth of field, no lens flares, no bloom.
- Even, crisp studio lighting; everything in sharp focus edge to edge.
- **No lettering, logos, numbers or readable UI text** in the frame. Screens show simple shapes, bars and blocks only. The website adds all words as sharp HTML.
- Palette, in words only: deep navy backgrounds, royal blue, soft mint-green accents, emerald green, off-white surfaces. **Never put hex codes or place names in a prompt** — Flow renders them as text in the video (that happened in the first batch).
- People: Indian business owners, consultants and staff in everyday smart-casual clothes. Realistic proportions, calm and natural expressions.
- Banned: robots, mechanical brains, glowing orbs or spheres, holograms, sci-fi corridors, T-shirts/teamwear, pickle or food products, stock-photo handshakes.
- Leave 25–30% plain navy space above the subjects so the site can place headings outside the action.

---

### 0. Home hero film — "a day that runs itself" (highest priority)
Placement: home hero only. After the four particle shapes (enquiry → lead → appointment → report), the particles dissolve into this film as the real-world result. The text beside it stays as HTML.
> Stylised 3D render matching a navy and mint palette, soft clay-like characters (same look as the existing BrandMint story film). One continuous locked-off shot, eye level, inside a bright small business in Bengaluru (an interior-design studio with fabric samples on shelves). A woman owner in her 30s sits at her desk with a laptop and a phone propped on a stand. Her phone lights up with a new chat message (a plain mint bubble, no text). Seconds later, a reply bubble appears by itself. A blank customer card slides onto her laptop screen. A calendar block turns mint. She glances over, smiles, and carries on sketching a client design while a colleague in the background brings in a sample board. Screens show only shapes and colour blocks, no letters. Everything in sharp focus, natural window light from the left, no motion blur, no depth-of-field blur, no lens flare, no holograms or robots. Keep the owner, phone and laptop in the centre third of the frame so it can be framed in a 4:3 panel without cropping them. 8 seconds, 16:9, highest native resolution.

### 1. Home → "Who we serve" panel (replaces the empty right column of the audience tabs)
Placement: `src/pages/Home.tsx`, `#partners` section only.
> Stylised 3D illustration, soft clay-render style matching a navy and mint palette. A small Bengaluru shopfront office at dusk seen in a slow, steady push-in. Three people work side by side: a retail shop owner checking a phone, a consultant at a laptop, and an institute coordinator holding a tablet. Thin mint paths of light connect their devices to one shared dashboard panel on the back wall showing simple bars and check marks (no text). Locked camera, everything in crisp focus, no blur, no lettering. 8 seconds, 16:9.

### 2. Home → Quantum Weave venture card (future venture, clearly separate from current services)
Placement: `#ventures` card visual only. Caption on site will say "Venture of BrandMint AI".
> Stylised 3D illustration in navy, blue and mint. A calm tabletop model of a community marketplace: small dimensional blocks representing an institution, a group of creators, a supplier warehouse and a small manufacturer workshop, linked by slim mint threads that weave together into one fabric-like network on a navy base. A slow 20° orbit. Sharp focus throughout, no people's faces close up, no text, no glowing spheres. 8 seconds, 16:9, seamless loop.

### 3. Academy page hero
Placement: `src/pages/Academy.tsx` hero only.
> Stylised 3D illustration. A bright, modern workshop room in Bengaluru. A trainer stands beside a large wall screen with simple workflow blocks and arrows (no text) while six Indian students and small-business owners at long tables follow along on laptops; one raises a hand. Navy walls, paper-white desks, mint accent chairs. Locked camera, crisp focus, even light, no lettering. 8 seconds, 16:9.

### 4. Contact section (home) — booking a discovery call
Placement: Home `#contact` only.
> Stylised 3D illustration. A business owner in a small Indian office sends a message on her phone; on the other side of a navy split frame, a BrandMint consultant at a desk sees it arrive, opens a calendar panel with simple blocks and a mint booked slot (no text), and smiles. A slim mint line joins the two halves. Locked camera, crisp focus, no blur, no lettering. 6 seconds, 16:9.

---

When a file is ready, put it in `Downloads` and tell Claude its exact name. Each will be inspected at full size, encoded and given its one placement, with posters and a reduced-motion still.

---
## Status after first batch (4 Dec 2026)
- Used: contact-booking (bottom hex strip cropped off), venture-marketplace (labels kept, spelled correctly), academy-workshop (top "Bengaluru #0B17FB" cropped; small hex codes remain on the classroom screen; laptops show Apple logos), who-we-serve-team (used, but shows "#2458A6" on the board and "#167958" on the saree, and a brown clay style off-palette).
- **Please regenerate "Who we serve"** with this prompt:
> Stylised 3D illustration with soft clay-like characters, deep navy walls and off-white desks with mint-green accents. In a small modern Indian office, three people work side by side: a shop owner checking a phone, a consultant on a laptop, and a coordinator holding a tablet. Thin mint-green light paths connect their devices to one wall board showing simple bars and check marks. The board, clothes and screens contain no letters, numbers or symbols of any kind. Locked camera, everything in sharp focus, no blur. 8 seconds, 16:9.
## Story film — regenerate so the flow runs one way (first → last)
Problem in the current film (`Animate_business_story_animation_6d253c1e_1080p.mp4`, used for the home "How it works" scroll film):
- The arc at the top runs from the workflow monitor **over and down** into the phone.
- A second line rises **up from the floor** into the phone (upward arrow, about 5–8 s).
- Near that junction some floor arrows point **left**, back toward the start.
- Inside the monitor, the block arrows loop around (right, down, left, up).
- There is also garbled text on a floating chat bubble at the far left.
These are drawn into the footage, so the site can't fix them; the scrolling only plays the frames in order.

> Stylised 3D render with soft clay-like characters, deep navy room, off-white desks, mint-green and royal-blue accents, same look as the existing BrandMint story film. One wide, locked-off shot showing four zones side by side from left to right: (1) a consultant and a business owner talking at a desk beside a phone, a checklist and a laptop; (2) a person at a large monitor showing simple workflow blocks in one straight row; (3) a phone, a customer card and a calendar with one mint slot; (4) two people beside a wall dashboard with bars and a rising line. A single continuous mint-green light line runs along the floor from the far left to the far right, passing each zone in order. It has no branches, no vertical lines, no loops and no line going back. Every arrowhead on it points to the right. Small light pulses travel only from left to right, one zone after another, and each zone lights up just as the pulse reaches it. Arrows inside the monitor also point only to the right. Screens, cards and bubbles show plain shapes and colour blocks only: no letters, numbers or symbols. Locked camera, everything in sharp focus, no blur, no lens flare. 10 seconds, 16:9, highest native resolution.

## Venture entity 01 — Quantum Weave (replace `venture-marketplace`)
The current clip (a tabletop model) does not show what Quantum Weave does. The card says: community commerce and merchandise infrastructure connecting buyers, communities, institutions, creators, suppliers and manufacturers. The new film must show one order travelling through that chain.
> Stylised 3D render with soft clay-like characters, deep indigo-night background, violet and mint-green accents, off-white surfaces. One slow, steady sideways camera glide, left to right, across four connected scenes on one long platform. (1) A college community: students in a campus courtyard choose a design together on a tablet showing plain colour swatches. (2) A creator at a small studio desk refines that design on a drawing tablet. (3) A small Indian garment workshop: a manufacturer and two staff fold and pack finished plain-coloured tote bags and caps into boxes. (4) A supplier warehouse loads the boxes onto a small delivery van that drives towards the community. A thin mint-green woven thread runs along the platform from scene to scene, one direction only, left to right, and gently weaves into a fabric pattern as it passes each scene. Products are plain colours with no prints. No letters, numbers, logos or symbols anywhere. Everything in sharp focus, no blur, no lens flare, no robots, no glowing orbs, no T-shirts, no food. 8 seconds, 16:9, seamless loop, highest native resolution.

- Optional: regenerate Academy with "screen shows coloured boxes and arrows only, no text; laptops have plain lids with no logos".