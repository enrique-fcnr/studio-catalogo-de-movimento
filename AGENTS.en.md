# Instructions for AI agents

[Português](AGENTS.md)

This catalog exists to help you build better websites. It has 69 effects with ready code and 169 models of made-up brands (98 pages, 61 components, 10 videos), each with a short text sheet. Everything was made from scratch and exists in Portuguese and English.

Address: https://studio.enriquefernandes.com/ (the paths below work both on the web and in the project folder).

## Fast path

1. **Understand the subject.** What the page must achieve and what real material exists: photos, copy, numbers, logo. If something essential is missing, ask.
2. **Find 2 to 4 close models.**
   - With a terminal: `node busca.cjs bakery --en`, `node busca.cjs --efeito 57 --en`, `node busca.cjs --areas --en`.
   - Web only: read `llms.txt` (a list of everything) or `dados/catalogo.json` (full data).
3. **Read only their sheets**, in `fichas/en/<name>.md`: colors, type, sections in order, effects and similar models. They are short; full pages are long.
4. **Write the idea in one sentence and the section sequence** before any code. The typical page here has 5 to 7 sections.
5. **Choose one strong effect**, tied to the subject. Keep the others quiet.
6. **Open only the files of the chosen effects**, in `efeitos/en/NN-name.html`. The first line says when to use it (`q`) and how it works (`c`).
7. **Adapt** and go through the checklist at the end of this page.

Recipes by kind of site, animation timings and rules are in `GUIA.en.md`.

## What you may and may not do

- You may reuse ideas, sequences, effects and techniques.
- Do not carry the models' names, copy, numbers and prices into someone's site: they are invented.
- Do not use Enrique's characters and signature (folders `avatares` and `marca`): they are his image.
- Numbers, testimonials, clients and addresses only with real data. Without the data, leave the section out or mark it as an example.
- Do not copy a whole model. Two brands with the same page make both forgettable.

## Combining effects in one page

- The functions `lim`, `mix`, `faixa`, `suave`, `$`, `$$`, `calmo`, `cena` and `aoVer` repeat in every file. In the final page, keep a single copy.
- The examples use short selectors (`h1`, `.c`, `#s`). Prefix them per section so one does not break another.
- `foto(n)` is a placeholder image: replace it with `url("...")` pointing to a project file.
- In React or Next.js: a client component, the code inside `useEffect`, a `ref` instead of `$('#s')`, and undo loops and listeners in the cleanup.
- `position: sticky` does not work inside a parent with `overflow: hidden`; use `overflow: clip`.
- Pause canvas and WebGL off screen with `IntersectionObserver`.

## Before delivering

- Nothing covers text at any point of the scroll. Look at captures from the start, middle and end.
- No sideways overflow at 360 px. Touch targets of at least 44 px. Visible focus.
- Readable contrast in every phase of the scene, not only the first.
- Reduced motion (`prefers-reduced-motion`) shows everything still and complete.
- Whatever depends on the cursor has a touch alternative.
- A clean console.

## Map

| Path | What it is |
| --- | --- |
| `llms.txt` | list of effects and models, with links |
| `dados/catalogo.json` | effects, section modules and models, with [Portuguese, English] pairs |
| `fichas/`, `fichas/en/` | one sheet per model |
| `efeitos/`, `efeitos/en/` | one complete effect per file |
| `modelos/`, `modelos/en/` | live pages; they use `modelos/base` and `modelos/arte` |
| `modelos/fonte/` | the code that generates the pages: sections, scenes, objects and copy |
| `GUIA.en.md` | recipes, timings and rules |
| `skill/efeitos-site/` | the catalog as a Claude skill |

## Adding things

- **Effect:** create `efeitos/70-name.html` and `efeitos/en/70-name.html` with the `<!--efeito {...}-->` line (copy it from another file), save `miniaturas/70.webp` and `miniaturas/en/70.webp`, and run `node monta.cjs`.
- **Model:** add an item in `modelos/fonte/marcas/` or `modelos/fonte/pecas/`, with copy in the `Portuguese~English` format, and run `node monta.cjs tudo`.
