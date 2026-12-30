# Escuna

Boat trips. Page, made-up brand for design study.

The camera crosses different seas and the route draws itself from island to island.

- Live page: https://studio.enriquefernandes.com/modelos/en/nautica-escuna.html
- Code: `modelos/en/nautica-escuna.html`
- Português: `fichas/nautica-escuna.md`

## Colors

- background: `#fbf4e6`
- text: `#0f2a3d`
- brand: `#e2572b`
- accent: `#4fa9b8`
- surface: `#e9e5d9`

## Type

Headings: EB Garamond 700, body: DM Sans, corners of 16px.

## Sections, in order

1. **Continuous flight.** The camera moves from one scene to the next without a cut, one line per stop. Effect: 02 Scroll-driven video with chapters.
2. **Text out of blur.** A short line comes into focus word by word. "Phones lose signal at eight. No one has complained so far" Effect: 17 Text that comes out of blur.
3. **Route on the map.** The path draws itself and lights each stop. "The way" Effect: 10 Line that draws itself and guides.
4. **Object that opens.** The object splits into slices and each part gets a caption. "The boat, top to bottom" Effect: 11 Product that opens into layers.
5. **Plans.** Prices side by side, with a monthly and yearly switch. "A place aboard"
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Tomorrow has wind" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **02 Scroll-driven video with chapters** (`efeitos/en/02-video-na-rolagem.html`): The scroll picks the frame from an image sequence drawn on canvas. The lines come and go at fixed stretches of the way.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.

## Similar

- [Nascente](pousada-nascente.md): forest lodge. One single flight: leaves the bedroom, passes the pool and rises to the forest.
- [Respiro](psicologia-respiro.md): online therapy. Layered landscape: the video call rises from the hill and the sky darkens to the end.
- [Varanda](casas-varanda.md): housing development. The camera flies in, crosses the living room and leaves through the porch.
- [Restinga](lancamento-restinga.md): beachfront launch. The camera goes from the sea to the bedroom with no cuts, and the plan list shows each picture at the cursor.

Paths from the catalog root: https://studio.enriquefernandes.com/
