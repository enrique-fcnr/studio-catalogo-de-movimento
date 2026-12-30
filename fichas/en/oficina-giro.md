# Giro

Auto repair shop. Page, made-up brand for design study.

The garage door rolls up like a shutter and the rev counter explains each dashboard warning.

- Live page: https://studio.enriquefernandes.com/modelos/en/oficina-giro.html
- Code: `modelos/en/oficina-giro.html`
- Português: `fichas/oficina-giro.md`

## Colors

- background: `#17181b`
- text: `#f4f1ea`
- brand: `#ff8a00`
- accent: `#3aa0ff`
- surface: `#28282b`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 6px.

## Sections, in order

1. **Opening blinds.** Colored slats fold away one by one and show the scene. "The door opens at seven" Effect: 53 Blinds that change the scene.
2. **Facts around the object.** The object turns slightly in the center with facts tied to it. "What the dashboard is saying" Effect: 63 Facts around the object.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "Service without mystery" Effect: 09 Pinned scene with steps.
4. **Before and after.** A draggable line divides the two versions. "Before washing the engine" Effect: 15 Beam that transforms.
5. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How many kilometers does it have?" Effect: 29 Ruler with momentum.
6. **Opening questions.** One answer at a time. "Counter questions"
7. **Giant name at the end.** The name closes the page edge to edge. "Is it making a noise?" Effect: 16 Footer with the giant name.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **53 Blinds that change the scene** (`efeitos/en/53-persiana.html`): Twelve slats show slices of the new image with background-position. They turn on the Y axis with a staggered delay; the image underneath only changes when the last one closes.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Quilate](banco-quilate.md): digital bank. The name turns to liquid metal and the reflection follows the cursor.
- [Polido](detalhamento-polido.md): car detailing. A cloth of light moves over the bodywork and the scratch is gone.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Farol](carro-farol.md): luxury cars. Black screen; a round headlight opens like an iris and reveals the car.

Paths from the catalog root: https://studio.enriquefernandes.com/
