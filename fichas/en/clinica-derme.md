# Derme

Skin clinic. Page, made-up brand for design study.

An arch grows into the room, with frank words instead of promises.

- Live page: https://studio.enriquefernandes.com/modelos/en/clinica-derme.html
- Code: `modelos/en/clinica-derme.html`
- Português: `fichas/clinica-derme.md`

## Colors

- background: `#fbf1ea`
- text: `#33211c`
- brand: `#c9735a`
- accent: `#8fa89a`
- surface: `#ece1db`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 44px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "Skin is not a filter" Effect: 03 Window that grows to full screen.
2. **Opening strips.** Narrow panels where one opens and the others step back. "What we treat" Effect: 30 Photo strip that opens.
3. **Guiding line.** A line draws itself and passes through each stop. "In three visits" Effect: 10 Line that draws itself and guides.
4. **Deck to drag.** Testimonials in a pile you swipe away. "Patients say" Effect: 32 Draggable deck.
5. **Opening questions.** One answer at a time. "Frankly"
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Come without makeup" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **32 Draggable deck** (`efeitos/en/32-baralho.html`): The front card follows the finger and turns a little. Thrown far or fast, it goes around and slips behind the pile; the others move up one place.

## Similar

- [Mirante](imoveis-mirante.md): high-end real estate. An arch frames the sunset and grows until it fills the screen.
- [Respiro](psicologia-respiro.md): online therapy. Layered landscape: the video call rises from the hill and the sky darkens to the end.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Marfim](dentista-marfim.md): dental practice. A title with images inside and an appointment explained as a chat.

Paths from the catalog root: https://studio.enriquefernandes.com/
