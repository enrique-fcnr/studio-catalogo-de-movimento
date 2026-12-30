# Polido

Car detailing. Page, made-up brand for design study.

A cloth of light moves over the bodywork and the scratch is gone.

- Live page: https://studio.enriquefernandes.com/modelos/en/detalhamento-polido.html
- Code: `modelos/en/detalhamento-polido.html`
- Português: `fichas/detalhamento-polido.md`

## Colors

- background: `#101418`
- text: `#eef2f4`
- brand: `#19c3b2`
- accent: `#ffb03a`
- surface: `#212529`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 12px.

## Sections, in order

1. **Revealing cursor.** A circle follows the cursor and shows the other version of scene and text. "Wipe it down" Effect: 22 Cursor that reveals the other version.
2. **Before and after.** A draggable line divides the two versions. "Six hours apart" Effect: 15 Beam that transforms.
3. **Sideways scroll.** Vertical scroll moves horizontally, with a progress bar. "From tire to roof" Effect: 07 Sideways scroll.
4. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Before we hand it back, we check" Effect: 63 Facts around the object.
5. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How big is the car?" Effect: 29 Ruler with momentum.
6. **Giant name at the end.** The name closes the page edge to edge. "Bring it dirty" Effect: 16 Footer with the giant name.

## Effects

- **07 Sideways scroll** (`efeitos/en/07-rolagem-lateral.html`): The section is as tall as the sideways distance, so 1 px of scroll moves 1 px across. The photos move a little slower than the panels.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **22 Cursor that reveals the other version** (`efeitos/en/22-cursor-revela.html`): The cursor paints a canvas mask that fades on its own. The second image only shows where the mask is. Bubbles of different sizes give the ink edge.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Farol](carro-farol.md): luxury cars. Black screen; a round headlight opens like an iris and reveals the car.
- [Giro](oficina-giro.md): auto repair shop. The garage door rolls up like a shutter and the rev counter explains each dashboard warning.
- [Quilate](banco-quilate.md): digital bank. The name turns to liquid metal and the reflection follows the cursor.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.

Paths from the catalog root: https://studio.enriquefernandes.com/
