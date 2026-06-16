# RISE Project — Brand Specification
**Akwa-Ibom State · Civic Tech Empowerment Platform**

---

## 1. Brand Foundation

### Mission Statement
RISE empowers every resident of Akwa-Ibom State — regardless of origin — with the skills, community, and opportunity to build in the digital economy.

### Core Brand Idea
**"The Land of Promise keeps its promise."**
Akwa-Ibom's motto is "Land of Promise." RISE activates that promise for non-indigenous residents and citizens alike — through education, technology, and inclusion.

### Brand Pillars
| Pillar | What It Means |
|---|---|
| **Belonging** | You don't have to be from here to be of here |
| **Building** | Practical skills over inspiration — we ship real things |
| **Rising Together** | The ARISE Agenda lifts residents, not just citizens |

---

## 2. Color System

Colors sourced directly from the official Akwa-Ibom State flag SVG (`commons.wikimedia.org/wiki/File:Flag_of_Akwa_Ibom_State.svg`).

### Core Palette

| Token | Name | Hex | Role |
|---|---|---|---|
| `--color-primary` | Akwa Orange | `#f68c36` | Primary actions, CTAs, hero backgrounds, logo |
| `--color-secondary` | Akwa Green | `#219951` | Success states, growth accents, section dividers |
| `--color-white` | White | `#ffffff` | Backgrounds, cards, text on dark |
| `--color-outline` | Earth Brown | `#782121` | Borders, subtle dividers, detail strokes |

### Extended Palette (derived)

| Token | Hex | Role |
|---|---|---|
| `--color-primary-dark` | `#c96f1e` | Hover state on orange elements |
| `--color-primary-light` | `#fdf0e0` | Orange tint backgrounds, highlight bands |
| `--color-secondary-dark` | `#166638` | Hover state on green elements |
| `--color-secondary-light` | `#e8f5ed` | Green tint backgrounds |
| `--color-ocean` | `#0d6ebd` | Digital/tech accent (coast reference from coat of arms) |
| `--color-ocean-light` | `#e8f2fb` | Ocean tint for tech/code sections |
| `--color-text` | `#1a1a2e` | Primary body text |
| `--color-text-muted` | `#5a5a72` | Secondary/caption text |
| `--color-surface` | `#fafafa` | Page background (off-white, not harsh white) |
| `--color-border` | `#e4e4e7` | Subtle UI borders |

### CSS Custom Properties (ready to paste)
```css
:root {
  /* Core — from official flag SVG */
  --color-primary:        #f68c36;
  --color-primary-dark:   #c96f1e;
  --color-primary-light:  #fdf0e0;
  --color-secondary:      #219951;
  --color-secondary-dark: #166638;
  --color-secondary-light:#e8f5ed;
  --color-white:          #ffffff;
  --color-outline:        #782121;

  /* Extended */
  --color-ocean:          #0d6ebd;
  --color-ocean-light:    #e8f2fb;
  --color-text:           #1a1a2e;
  --color-text-muted:     #5a5a72;
  --color-surface:        #fafafa;
  --color-border:         #e4e4e7;
}
```

### Color Usage Rules
- **Orange** leads on every hero, CTA button, and primary navigation element
- **Green** signals completion, progress, and opportunity (bootcamp progress bars, success messages)
- **Ocean Blue** is the "digital layer" — used for code blocks, tech sections, links
- **Earth Brown** (`#782121`) is for subtle structural detail only — never as a fill or background
- **Never** use orange text on white at small sizes (fails WCAG AA contrast); use `--color-text` or `--color-primary-dark` instead

---

## 3. Typography

### Type Scale

| Role | Font | Weight | Size (rem) |
|---|---|---|---|
| Display / Hero | Plus Jakarta Sans | 800 (ExtraBold) | 3.5–5rem |
| H1 | Plus Jakarta Sans | 700 (Bold) | 2.25rem |
| H2 | Plus Jakarta Sans | 700 (Bold) | 1.75rem |
| H3 | Plus Jakarta Sans | 600 (SemiBold) | 1.375rem |
| Body | Inter | 400 (Regular) | 1rem |
| Body strong | Inter | 600 (SemiBold) | 1rem |
| Caption / Label | Inter | 500 (Medium) | 0.875rem |
| Code / Curriculum | Geist Mono | 400 | 0.9rem |

### Font Loading (Google Fonts)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

### CSS Font Tokens
```css
:root {
  --font-display: 'Plus Jakarta Sans', sans-serif;
  --font-body:    'Inter', sans-serif;
  --font-mono:    'Geist Mono', 'Fira Code', monospace;
}
```

### Typography Rationale
- **Plus Jakarta Sans** — designed in Indonesia, widely adopted by African tech platforms (Paystack, Flutterwave ecosystem). Geometric, confident, reads authoritatively at display sizes.
- **Inter** — universally legible for instructional/curriculum content. Zero fatigue for long reads.
- **Geist Mono** — for code examples in the bootcamp curriculum sections.

---

## 4. Spacing & Layout

### Base Scale (8pt grid)
```css
:root {
  --space-1:  0.25rem;  /*  4px */
  --space-2:  0.5rem;   /*  8px */
  --space-3:  0.75rem;  /* 12px */
  --space-4:  1rem;     /* 16px */
  --space-6:  1.5rem;   /* 24px */
  --space-8:  2rem;     /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-24: 6rem;     /* 96px */
}
```

### Border Radius
```css
:root {
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   20px;
  --radius-full: 9999px;  /* pill buttons */
}
```

### Max Content Width
```css
:root {
  --width-content: 1120px;
  --width-narrow:  720px;   /* article / bio pages */
}
```

---

## 5. Logo Direction

### Primary Mark Concept
The RISE wordmark should feature:
- **"RISE"** in Plus Jakarta Sans ExtraBold, all caps
- A **rising arrow or upward chevron** integrated into the R or as a standalone mark — echoing the forward arrow on the Akwa-Ibom State flag
- Dominant color: `#f68c36` (Akwa Orange) on white, or white on `#f68c36`
- Optional sub-line: **"Akwa-Ibom State"** in regular weight below, in `--color-text-muted`

### Logo Lockups Needed
1. **Horizontal** — mark + wordmark side by side (nav, header)
2. **Stacked** — mark above wordmark (app icon, social avatar)
3. **Mono dark** — single color `#1a1a2e` on light backgrounds
4. **Mono light** — white on dark/orange backgrounds

### What to Avoid
- Do not replicate the state coat of arms — that is a government seal, not a program mark
- Do not use the state flag as a background pattern
- Avoid gradients — the state identity is flat and bold; RISE should match that confidence

---

## 6. Iconography

- **Style:** Outlined icons, 1.5–2px stroke, rounded line caps
- **Recommended library:** Lucide Icons (MIT license, React-native-friendly)
- **Size standard:** 20px in UI, 24px in feature sections, 40–48px for feature icons

---

## 7. Voice & Tone Guide

### Brand Voice Attributes

| Attribute | What It Means | What It Is NOT |
|---|---|---|
| **Inclusive** | Speaks to every resident — no origin qualifier | Exclusive, gatekeeping, tribal |
| **Direct** | Leads with outcomes. Clear sentences. | Bureaucratic, jargon-heavy |
| **Empowering** | Assumes the reader is capable | Condescending, motivational-poster |
| **Civic Pride** | Celebrates Akwa-Ibom without requiring you to be from it | Nationalistic, exclusive |
| **Practical** | Skills → jobs → outcomes | Vague inspiration without substance |

### Tone by Context

| Page / Section | Tone | Example |
|---|---|---|
| **Hero / Homepage** | Bold, welcoming, action-first | "Akwa-Ibom is rising. You're part of it." |
| **About / Mission** | Warm, civic, purposeful | "RISE was built on a simple belief: where you're from doesn't determine what you can build." |
| **Program / Curriculum** | Clear, practical, confident | "12 weeks. Real projects. Full-stack skills you can deploy." |
| **Apply CTA** | Urgent but not pressured | "Applications are open. Bring your drive — we'll handle the rest." |
| **Governor / Coordinator profile** | Respectful, visionary | "Leading with purpose under the ARISE Agenda." |
| **Success stories** | Human, specific, celebratory | "Emeka came from Anambra. He built his first app in week 4." |
| **Error states / 404** | Light, helpful | "This page isn't here yet — but you can still rise from here." |

### Copy Rules
1. **Lead with the person, not the program.** "You will build." not "RISE will teach you."
2. **Spell out RISE on first mention** on every page — don't assume the reader knows the acronym.
3. **Avoid "non-indigenous"** in public-facing copy. Use "all residents" or "everyone who calls Akwa-Ibom home."
4. **Use active verbs:** Build. Ship. Connect. Rise. Contribute. — not "be empowered to build."
5. **Numbers are credible.** "12 weeks. 6 projects. 1 portfolio." beats "a transformative journey."
6. **Faith-aware, not faith-required.** The state has deep Christian identity. Occasional purpose/calling language lands well, but never excludes.

### Sample Microcopy

**Primary CTA:** `Apply Now` (not "Get Started" — RISE has stakes)
**Secondary CTA:** `Learn About the Program`
**Navigation apply link:** `Join RISE`
**Empty state:** `Your cohort hasn't started yet. Check back after enrollment.`
**Success message:** `Application received. We'll be in touch within 5 business days.`

---

## 8. Imagery Direction

- **Photography style:** Real people, real contexts — not stock. Preference for Akwa-Ibom locations (Uyo, Eket, the coastline).
- **Color treatment:** Warm-toned, slightly saturated. Avoid cold/blue-grey filters.
- **Subjects:** Diverse residents — show Igbo, Yoruba, Hausa, Ibibio faces together in the same frame.
- **Tech context:** Laptops open, code on screen, collaborative — not solo "coding in the dark" tropes.
- **The coast:** Use the Akwa-Ibom coastline (longest in Nigeria) as a visual anchor — open horizon = open opportunity.

---

## 9. ARISE Agenda Integration

The Governor's ARISE Agenda should be referenced contextually — RISE is a citizen-level expression of that agenda.

| ARISE Pillar | RISE Connection |
|---|---|
| **E** — Education & Health | The bootcamp directly delivers on this |
| **R** — Rural Development | Ensure curriculum reaches beyond Uyo |
| **A** — Agricultural Revolution | Digital tools for agri-tech are a valid curriculum track |
| **I** — Infrastructural Advancement | Web platforms ARE infrastructure |
| **S** — Security Management | Digital literacy reduces vulnerability |

Use this framing when writing the "Why RISE?" section and any grant/government-facing copy.

---

## 10. Coordinator Profile — Ambassador Sunday Usikhifo

**Full Name:** Ambassador Sunday Usikhifo
**Official Title:** Personal Assistant to the Governor on Volunteer Services
**Role in RISE:** Coordinator of Non-Indigenes in Akwa-Ibom State; Founder & Director of Studies, ARISE ICT Hub
**Secretariat:** Non-Indigene Secretariat, Ewet Housing Estate, Uyo (two-storey complex, 33 offices — personally donated)

### About
Ambassador Usikhifo is the driving force behind both the non-indigene community's integration into Akwa-Ibom State's civic life and the state's digital skills pipeline. As Personal Assistant to Governor Umo Eno on Volunteer Services, he operates at the intersection of civic inclusion and human capital development.

He founded the **ARISE ICT Hub**, which graduated its first cohort of **135 trainees** in February 2026 — with Governor Eno personally attending the graduation and commending Usikhifo for "effectively translating the ARISE Agenda into practical outcomes in digital skills development, ICT growth, and youth empowerment."

Beyond the ICT Hub, he has invested personally in the non-indigene community's institutional infrastructure — donating a secretariat complex and three operational buses to support the association's reach across all 31 LGAs.

### Profile Page Copy (draft)
> **Ambassador Sunday Usikhifo** is the Personal Assistant to Governor Umo Eno on Volunteer Services and the founder of the ARISE ICT Hub. A practitioner of the belief that Akwa-Ibom's promise belongs to everyone who calls it home, he has built the infrastructure — literally and institutionally — for non-indigenous residents to participate fully in the state's growth. Under his leadership, the ARISE ICT Hub graduated its first 135 trainees in digital and tech skills, with more cohorts underway.

### Leadership Style Keywords (for voice/tone consistency)
- Practical over rhetorical ("real progress is driven by commitment, structure, and purposeful leadership")
- Sacrifice-first — invested personal assets before asking others
- Institutional builder — secretariat, buses, graduation ceremonies
- Aligned with ARISE Agenda, loyal to Governor Eno's vision

---

## 11. ARISE ICT Hub — Bootcamp Details

**Program Name:** ARISE ICT Hub
**Type:** Digital skills / tech bootcamp
**Founded by:** Ambassador Sunday Usikhifo
**Endorsement:** Governor Umo Eno (attended graduation ceremony)
**First Cohort:** 135 trainees graduated February 2026
**Location:** Uyo, Akwa-Ibom State
**Focus Areas:** Digital skills development, ICT, youth empowerment
**Target:** Primarily youth; open to non-indigene and indigene residents
**Affiliation:** Part of the broader ARISE Agenda — Education & Human Capital pillar

### Curriculum Recommendation (for the platform)
Given the bootcamp's ICT/digital skills focus and the full-stack framing you described, suggested tracks:

| Track | Duration | Outcome |
|---|---|---|
| Web Fundamentals | 4 weeks | HTML, CSS, responsive design |
| Full-Stack Development | 8 weeks | JavaScript, Node.js, databases, deployment |
| Digital Skills Essentials | 2 weeks | Productivity tools, internet safety, basic tech literacy |

---

## 12. Open Items

- [ ] Full RISE acronym (if it's more than "ARISE ICT Hub")
- [ ] Exact cohort size and next application window
- [ ] Any existing logo/visual assets from the ICT Hub
- [ ] Preferred web stack (Next.js recommended for the platform)
- [ ] Ambassador Usikhifo profile photo URL for the profile page
- [ ] Curriculum syllabus details beyond "digital skills / ICT"
