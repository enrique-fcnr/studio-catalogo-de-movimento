# Guide: motion on modern sites

[Português](GUIA.md)

What I learned building 69 effects and 169 models. It helps you start a new site without starting from zero, with or without an AI agent. Instructions for agents: [AGENTS.en.md](AGENTS.en.md).

## How to build a new site

1. **Find references.** Search the catalog by field, color or effect (`node busca.cjs bakery --en`).
2. **Write the idea in one sentence.** "The page is a full day at the bakery." If it does not fit in one sentence, there are too many ideas.
3. **Define the section sequence** before the code. Here, the typical page has 6.
4. **Choose one strong effect** that relates to the subject. Keep the rest quiet.
5. **Copy the effect** and replace `foto(n)` with the real images.
6. **Check** on a phone, with the keyboard, and with reduced motion on.

## Recipes

| Kind of site | Sequence of effects |
| --- | --- |
| Physical product | 18 name behind the product → 01 text that lights up → 08 object that crosses → 11 layers → 35 marquees → 16 name in the footer |
| Software | 12 panel behind the hill → 33 interface at work → 09 scene with steps → 59 questions as a chat → 27 narrating button → 16 name in the footer |
| Studio, portfolio | 47 page built live → 17 text out of blur → 23 list with photo → 06 stacking cards → 56 loose photos → 37 name in dots |
| Restaurant, café | 03 growing window → 57 a day by the hour → 31 fan → 14 same scene behind → 28 drag to confirm → 16 name in the footer |
| Property, hotel, architecture | 02 scroll-driven video → 14 same scene behind → 30 photo strip → 15 before and after → 28 drag to confirm |
| Office, clinic | 17 text out of blur → 09 scene with steps → 10 guiding line → 32 deck → 29 ruler → 27 narrating button |
| Event, music | 52 loader that becomes the opening → 50 wheel of cards → 20 flip board → 66 turntable → 65 coupon → 43 falling pieces |

## What shows up most in the models

| Effect | In how many of the 169 |
| --- | --- |
| 16 Footer with the giant name | 62 |
| 33 Product interface at work | 30 |
| 21 Rolling numbers | 26 |
| 12 Panel that rises from behind the hill | 25 |
| 27 Button that narrates the submission | 25 |
| 09 Pinned scene with steps | 24 |
| 17 Text that comes out of blur | 24 |
| 18 Name behind the product | 21 |

## Timings

Starting points. Most motions sit between 0.3 and 0.9 s.

| Motion | Time |
| --- | --- |
| Text out of blur | 1.8 s per sentence, 3 to 4 words at a time |
| Change in squares | 0.35 s covering, 0.35 s opening |
| Photo growing to full screen | 0.8 s; text only at the end |
| Rolling numbers | 0.6 s per column, 0.13 s between lines |
| List bar | in 0.12 s, out 0.7 s |
| Ink that swaps the photo | 0.4 s out, 0.4 s in |
| Letters in random order | 0.9 s per sentence |
| Day and night theme | 0.25 s on color |

Smooth scroll: on each frame, `value += (target - value) * 0.14`.

## Rules

- Animate only `transform`, `opacity` and `clip-path`.
- At most one heavy effect (canvas, WebGL or pinned scene) every two sections.
- Nothing passes in front of text. If the object moves, the text stays out of its way.
- With no cursor (phones), what the mouse reveals becomes a tap or happens by itself.
- A sentence split into letters carries the whole text in a screen-reader-only element (`so-leitor`).
- Numbers, testimonials and reach maps only with true data.
- Scroll-driven video: 90 to 150 WebP frames; show the first before downloading the rest.

## When to use a library

Only effect 46 loads one (three.js). GSAP with ScrollTrigger pays off when many pinned scenes chain together; three.js, when there is a real 3D model (`.glb`); Lenis, when the scene asks for smooth scrolling across the page.

## Limits

- The glass that bends the background (41) only bends in Chrome and Edge; elsewhere it becomes frosted glass.
- The CSS-only scroll scene (44) shows its final state in browsers without support.
- The models are design studies: brands, prices, numbers and testimonials are invented.
