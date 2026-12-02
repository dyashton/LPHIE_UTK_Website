# ΛΦΕ Website Design Language

Cloud Seal Ceremonial is stronger than a typical fraternity website.

Most fraternity sites end up looking like one of three things:

- generic Bootstrap + navy + stock photos
- university admissions page
- startup landing page with statistics and cards

None of those fit ΛΦΕ.

**Cloud Seal Ceremonial** is the coherent visual language. It tells every future design decision what belongs and what does not.

Treat this document as an architecture guide for atmosphere and meaning — not a component checklist.

---

## Core Philosophy

The website should feel less like a marketing page and more like entering a ceremonial hall that has been documenting the chapter for decades.

It should communicate:

- lineage
- permanence
- tradition
- scholarship
- brotherhood

before recruitment.

Visitors should feel they are exploring an archive rather than being sold something.

Every page should feel intentional and almost museum-like.

---

## Design Keywords

### Primary

- Ceremonial
- Archival
- Scholarly
- Timeless
- Quiet
- Formal
- Brotherhood
- Heritage

### Supporting

- Clouds
- Seal
- Ink
- Stone
- White silk
- Dragon
- Calligraphy
- Scroll
- Flag
- Tradition

### Avoid

- Startup
- Modern
- Futuristic
- Flashy
- Gaming
- Luxury
- Neon
- Tech

---

## Emotional Journey

Optimize for atmosphere, not conversion.

### Landing

"I've entered somewhere important."

### Scroll

"This organization has history."

### Brothers

"These are real people."

### Family Tree

"I belong to something larger."

### Alumni

"This lasts beyond college."

### Contact

"I'd like to learn more."

---

## Color Philosophy

Not a "blue website."

### Ink

Primary background. Almost black. Used everywhere.

Feels like old archival paper dipped in ink.

### White

Reserved. Not constant.

Large white sections should feel like opening an important document.

Examples:

- Constitution excerpts
- Motto
- Family Tree
- Historical timeline

White becomes a ceremonial pause.

### Royal Blue

Accent only. Never the background.

Used for:

- links
- active navigation
- timeline highlights
- decorative ticks
- dragon eyes
- hover states

Blue should feel precious.

### Gold

Avoid — unless used on the official seal itself.

---

## Typography

### Cinzel

Rare. Used almost ceremonially.

Only for:

- ΛΦΕ
- Greek motto
- page hero
- important quotations
- seal captions

One major Cinzel lockup per page.

Never paragraph text. Never navigation. Never cards.

### IBM Plex Sans

Everything else:

- section titles
- body
- navigation
- captions
- forms
- timeline
- cards

---

## Layout Philosophy

The page is not divided into cards.

Think instead of:

- pages
- panels
- scrolls
- chapters

Every section is a "chapter."

Example flow:

```
Hero
↓
History
↓
Brotherhood
↓
Gallery
↓
Lineage
↓
Contact
```

Each separated by atmosphere rather than boxes.

---

## Decorative Language

### Cloud transitions

Instead of wave dividers.

Slow. Soft. Nearly invisible.

Used between major chapters.

### Flag Bar

One horizontal white bar, inspired by the fraternity flag.

Can divide sections, appear behind headings, or frame quotes.

Should become recognizable.

### Corner ticks

Inspired by certificates, official seals, and archival documents.

Placed around images, hero sections, and quotes.

### Dragon stamp

Never mascot art.

Instead: embossed, watermark, seal, wax stamp.

Used behind headings at low opacity.

### Seal frame

Occasionally frame:

- portraits
- important announcements
- chapter awards
- executive board

---

## Photography Rules

Photography tells the story — not UI.

Large photography. Minimal borders. Natural lighting. Real events.

Avoid:

- tiny cards
- stock photos
- photo mosaics

Prefer:

```
large image
caption
story
```

Like a historical archive.

---

## Motion Language

Motion should feel like turning pages — not app animations.

| Element | Motion |
|---------|--------|
| Images | fade upward |
| Clouds | drift |
| Flag bar | slides across |
| Dragon watermark | appears slowly |
| Timeline | reveals |
| Navigation | quiet fade |

No bouncing. No spinning. No flashy transforms.

---

## Components

### Hero

Large photograph. Mist overlay. Seal watermark. Minimal text.

```
ΛΦΕ

University of Tennessee

Building Better Men Since …

↓
```

### Section Heading

```
━━━━━━━━━━━━

History

━━━━━━━━━━━━
```

with subtle corner marks.

### Pull Quote

White background. Blue quotation mark. Cinzel. Centered.

Feels like a framed inscription.

### Timeline

Vertical. Minimal. Archival.

Dates in blue. Descriptions in Plex.

### Executive Board

Portraits. No floating cards.

Instead: large portrait, name, office, short paragraph.

### Register

The chapter numbers its brothers and confers a line name on each. The site shows that record in conferral order instead of as a wall of profile cards.

- One entry per brother, grouped by era (crossing class), ordered by line number.
- Era heading: class title in Plex, then "Crossed {date}" taken from the timeline dataset.
- Executive Board sits first, ranked President, IVP, EVP, Secretary, Treasurer; Active Brothers follow, by line number. Both repeat entries from the eras below, which own the deep-link ids.
- The timeline uses the same eras: each crossing class opens one; earlier events fall under Origins.

### Family Tree

This is the only page allowed to use UT orange.

Orange identifies Tennessee lineage. Everything else remains ceremonial.

### Gallery

Full-width photographs. Very little chrome.

Hover reveals location, year, event.

---

## Texture

Use almost invisible textures:

- paper grain
- ink wash
- cloud opacity
- stone
- linen

Avoid noise, grunge, and heavy parchment.

---

## Iconography

Minimal. Prefer line icons — or none.

Instead use seals, ticks, flags, and Greek letters.

---

## Navigation

Should feel like opening a book.

Primary ribbon (table of contents):

```
ΛΦΕ · Brotherhood · History · Gallery · Lineage · Recruitment · Contact · Chapter
```

Minimal. Lots of whitespace. Plex for links. Cinzel only on ΛΦΕ.

Active chapter: a short royal-blue tick that slides between items.
Hover: a quieter white silk underline that draws from the left.

Secondary pages (About, Philanthropy, Merch) and the full mobile TOC live in the **Chapter Sidebar** — not a dropdown card.

---

## Chapter Sidebar (Volume Drawer)

**Named pattern.** The Chapter control does not open a menu — it opens a volume.

This is the site’s model for any secondary panel, overflow navigation, or “more in this archive” surface. Prefer this over dropdowns, popovers, and glass sheets.

### Metaphor

Opening the next leaf of a bound book. The main page stays in ink shadow; a new page slides in from the right.

### When to use

- Chapter / secondary navigation
- Mobile full table of contents
- Future: filters, archival indexes, or “also in this volume” lists that need ceremony

Do **not** use for tiny tooltips, form errors, or one-line confirms.

### Anatomy

```
┌─────────────────────────┐
│  [Dragon seal]  Chapter │  ← seal + one Cinzel word
│  ━━━━━━━━━              │  ← Flag Bar (draws left → right)
│                         │
│  CONTENTS               │  ← small caps / tracked Plex label
│  Home                   │
│  Brotherhood            │  ← large Plex links, generous leading
│  History                │
│  …                      │
│                         │
│  ALSO IN THIS VOLUME    │
│  About                  │
│  Philanthropy           │
│  Merch                  │
│                         │
│  Leadership Among Men   │  ← quiet Cinzel motto (closing line)
└─────────────────────────┘
```

### Visual rules

- Full-height ink panel (`background`), not a floating card
- Hairline seam on the leading edge only (`border-l` tertiary) — no heavy box, no shadow stack
- Soft mist wash inside the panel (nearly invisible); no backdrop-blur on the dimmed page
- Dimmed field behind: ink at ~70% opacity — atmosphere, not glassmorphism
- Max width ~`md` — a page, not a takeover wall on desktop
- Whitespace over dividers; section labels in tracked uppercase Plex, not Cinzel
- Links: large, calm, ink/white; active/hover uses a blue underline that *draws*, not a pill or fill

### Motion (page turn)

| Beat | Behavior |
|------|----------|
| Overlay | Quiet fade |
| Panel | Slides from the right (ease like a turning leaf) |
| Mist | Drifts in slightly slower than the panel |
| Seal | Appears slowly (opacity + slight settle) |
| Flag bar | Draws left → right after the seal |
| Links | Staggered fade-up, short travel — like lines revealing on a page |
| Motto | Last to appear |

No bounce. No spin. No springy overshoot. Respect `prefers-reduced-motion` (instant open, no stagger).

### Interaction

- Trigger labeled **Chapter** (not “Menu” / “More”)
- Escape and backdrop dismiss; return focus to the trigger
- Lock body scroll while open
- Close on navigate

### Anti-patterns for this surface

- Rounded card dropdown under the nav
- Accent border-2 boxes
- Backdrop blur / frosted glass
- Icon grids or hamburger-only chrome without the volume metaphor
- Cinzel on every link
- Dense SaaS filter chips

### Reference

Implemented as the Chapter drawer in `src/components/Navbar.jsx`.

---

## Footer

Looks like the closing page of a book.

Seal. Chapter address. Socials. Greek motto. Small dragon watermark.

---

## Things We Never Do

- Glassmorphism
- Giant gradients
- Neon
- Purple glows
- Dashboard UI
- Metric counters
- "500+ Members"
- Floating cards everywhere
- Overuse of Cinzel
- Bright blue backgrounds
- SaaS buttons
- Generic hero with CTA left and image right

---

## Design North Star

If Princeton's archives, a traditional Greek ritual book, and a museum exhibition were blended with the symbolism of ΛΦΕ, the result should be this website.

The goal is not to look old — it is to look **enduring**. Every design choice should reinforce the feeling that the chapter has a living history, a strong sense of identity, and a future built on that foundation.
