# Parafuso

Phone repair. Page, made-up brand for design study.

The phone comes apart on screen, screw by screw, and returns whole.

- Live page: https://studio.enriquefernandes.com/modelos/en/conserto-parafuso.html
- Code: `modelos/en/conserto-parafuso.html`
- Português: `fichas/conserto-parafuso.md`

## Colors

- background: `#f3f3ee`
- text: `#15171a`
- brand: `#1a6bff`
- accent: `#ffcf33`
- surface: `#e2e3de`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 20px.

## Sections, in order

1. **Object that crushes the name.** The product drops, squashes the name, and color bursts from the hit. Effect: 51 Object that drops and squashes the name.
2. **Object that opens.** The object splits into slices and each part gets a caption. "What is inside" Effect: 11 Product that opens into layers.
3. **Opening strips.** Narrow panels where one opens and the others step back. "What is wrong with it?" Effect: 30 Photo strip that opens.
4. **Menu with tabs.** Large tabs change the list of items and the drawing. "Price before opening"
5. **Questions as a chat.** Questions become a chat with typed answers. "Before you bring it" Effect: 59 Questions as a chat.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "Any left over?" Effect: 43 Pieces that fall and pile up.

## Effects

- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **51 Object that drops and squashes the name** (`efeitos/en/51-objeto-esmaga-nome.html`): The object falls with simple gravity. On impact the letters go to 55% of their height and spring back from the baseline, and the screen shakes 8 px. The same spring drives both.
- **59 Questions as a chat** (`efeitos/en/59-perguntas-em-conversa.html`): The question you tap leaves the list and becomes a bubble; three dots wait according to the length of the answer, 1.1 s at most. The list below shows only what is left to ask. The history is aria-live, so screen readers follow it.

## Similar

- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Carga](academia-carga.md): gym. A weight drops, shakes the name, and the ruler works out your plates.
- [Focinho](veterinaria-focinho.md): veterinary clinic. The pet looks at the cursor, talks to its owner and the chart looks like a toy.
- [Manso](cervejaria-manso.md): craft brewery. Three beers, three screen colors. The can switches in the center and each flavor gets its own place.

Paths from the catalog root: https://studio.enriquefernandes.com/
