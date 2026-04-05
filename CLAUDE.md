# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MechAssist is a static marketing website for a bike and car repair service operating across India. It is a single-page application with no build system, package manager, or framework — just vanilla HTML, CSS, and JavaScript.

## Running Locally

Open `index.html` directly in a browser, or serve it with any static file server:

```bash
python3 -m http.server 8080
# or
npx serve .
```

## Architecture

Three files form the entire frontend:

- [index.html](index.html) — single HTML file with all page sections (Hero, Services, Helpline, CNG, 360° Service, EV, Awards, Impact, Footer). Sections are identified by `id` attributes used for both anchor navigation and JS targeting.
- [styles.css](styles.css) — all styles. Organized as: CSS tokens (`:root` variables) → reset → utilities → component blocks in page order → responsive breakpoints → scroll-reveal animations.
- [script.js](script.js) — vanilla JS, no dependencies. Each feature is an IIFE: header scroll shadow, hamburger menu, smooth scroll with header offset, IntersectionObserver-based scroll reveal, animated counters (`data-target` attribute), active nav link tracking.

## Design Tokens

All design values are CSS custom properties defined in `:root` in [styles.css:9-40](styles.css#L9-L40):
- Primary brand colour: `--yellow` (`#FFD700`)
- Fonts: `Poppins` (display/headings) and `Inter` (body)
- 8px grid rhythm, mobile-first responsive (breakpoints: 480px, 767px, 900px, 1023px)

## Animated Counters

Counter elements use `data-target="NUMBER"` on `<span>` elements. The JS in [script.js:156-212](script.js#L156-L212) animates them via IntersectionObserver when scrolled into view. The `formatNumber` function applies suffix formatting (K+, L+) automatically.

## Scroll Reveal

JS adds `.reveal` or `.reveal-stagger` classes to elements defined in selector lists ([script.js:91-127](script.js#L91-L127)). CSS transitions handle the animation. To add new elements to the reveal system, add their selector to the appropriate array in `initReveal()`.

## Placeholder Links

Booking/CTA buttons currently link to `https://book.example.com/service` — these are placeholders that need to be replaced with the real booking URL before going live.

## Images

Local images are in the project root: `MechAssist Logo.png`, `Mechanic at work on engine.png`, `reference.png`, `Book a mechanic logo design.png`. The helpline and CNG sections use Unsplash URLs for placeholder imagery.
