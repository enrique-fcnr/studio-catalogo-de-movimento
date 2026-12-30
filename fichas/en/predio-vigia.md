# Vigia

Real estate launch. Page, made-up brand for design study.

A tower at night: each floor is a strip of light that opens into an apartment.

- Live page: https://studio.enriquefernandes.com/modelos/en/predio-vigia.html
- Code: `modelos/en/predio-vigia.html`
- Português: `fichas/predio-vigia.md`

## Colors

- background: `#0b1230`
- text: `#f3efe4`
- brand: `#ffb84d`
- accent: `#5a7dff`
- surface: `#1c233e`

## Type

Headings: Archivo narrow, weight 620, body: DM Sans, corners of 2px.

## Sections, in order

1. **Loader that becomes the opening.** The count from 0 to 100 opens the scene and hands over the title. "Twenty-one floors of lit windows" Effect: 52 Loader that becomes the opening.
2. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Choose by the view" Effect: 63 Facts around the object.
3. **Opening strips.** Narrow panels where one opens and the others step back. "Three plans, one movable wall" Effect: 30 Photo strip that opens.
4. **Before and after.** A draggable line divides the two versions. "By day and by night" Effect: 15 Beam that transforms.
5. **Route on the map.** The path draws itself and lights each stop. "On foot, from the front door" Effect: 10 Line that draws itself and guides.
6. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "Simulate the down payment" Effect: 29 Ruler with momentum.
7. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Go up to the show apartment" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **52 Loader that becomes the opening** (`efeitos/en/52-carregamento-vira-abertura.html`): The counter follows the real images (one Promise per image) and never stays more than 2.5 s on screen. At the end the bar grows in height and becomes the opening photo itself; the number leaves and the title comes in.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Poeira](carro-poeira.md): off-road launch. The off-roader changes color in front of the name and you choose what goes on the roof.
- [Polido](detalhamento-polido.md): car detailing. A cloth of light moves over the bodywork and the scratch is gone.
- [Giro](oficina-giro.md): auto repair shop. The garage door rolls up like a shutter and the rev counter explains each dashboard warning.
- [Quilate](banco-quilate.md): digital bank. The name turns to liquid metal and the reflection follows the cursor.

Paths from the catalog root: https://studio.enriquefernandes.com/
