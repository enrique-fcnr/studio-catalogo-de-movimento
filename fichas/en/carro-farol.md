# Farol

Luxury cars. Page, made-up brand for design study.

Black screen; a round headlight opens like an iris and reveals the car.

- Live page: https://studio.enriquefernandes.com/modelos/en/carro-farol.html
- Code: `modelos/en/carro-farol.html`
- Português: `fichas/carro-farol.md`

## Colors

- background: `#08090c`
- text: `#f2f2f0`
- brand: `#e01e2b`
- accent: `#c9ccd3`
- surface: `#1a1a1d`

## Type

Headings: Host Grotesk 300, body: Host Grotesk, corners of 0px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "Light first" Effect: 03 Window that grows to full screen.
2. **Sideways scroll.** Vertical scroll moves horizontally, with a progress bar. "Up close" Effect: 07 Sideways scroll.
3. **Facts around the object.** The object turns slightly in the center with facts tied to it. "No adjectives" Effect: 63 Facts around the object.
4. **Before and after.** A draggable line divides the two versions. "Day and night, the same line" Effect: 15 Beam that transforms.
5. **Contact request.** Short form, sent by button or by dragging. "One lap, no salesperson" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
6. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **07 Sideways scroll** (`efeitos/en/07-rolagem-lateral.html`): The section is as tall as the sideways distance, so 1 px of scroll moves 1 px across. The photos move a little slower than the panels.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Polido](detalhamento-polido.md): car detailing. A cloth of light moves over the bodywork and the scratch is gone.
- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.
- [Nascente](pousada-nascente.md): forest lodge. One single flight: leaves the bedroom, passes the pool and rises to the forest.
- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.

Paths from the catalog root: https://studio.enriquefernandes.com/
