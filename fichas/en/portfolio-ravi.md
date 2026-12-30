# Ravi

Developer portfolio. Page, made-up brand for design study.

Two cursors build the page in front of you: they select, fill and type.

- Live page: https://studio.enriquefernandes.com/modelos/en/portfolio-ravi.html
- Code: `modelos/en/portfolio-ravi.html`
- Português: `fichas/portfolio-ravi.md`

## Colors

- background: `#0f0f12`
- text: `#f4f4f1`
- brand: `#ff4438`
- accent: `#6d7cff`
- surface: `#202023`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 4px.

## Sections, in order

1. **Page built live.** Named cursors select and fill each block of the opening. "I build what you design" Effect: 47 Page built live.
2. **Word drum.** Words roll on a cylinder next to a fixed phrase. "I work with" Effect: 61 Drum of images.
3. **Stacking cards.** Each card covers the previous one, which steps back a little. "Projects" Effect: 06 Stacking cards.
4. **Before and after.** A draggable line divides the two versions. "From sketch to live" Effect: 15 Beam that transforms.
5. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "The rest of the desk" Effect: 33 Product interface at work.
6. **Contact request.** Short form, sent by button or by dragging. "Tell me the deadline" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **47 Page built live** (`efeitos/en/47-pagina-montada.html`): A list of steps says where each cursor goes, what it selects and which class it turns on. The four-corner outline follows the chosen block by real measurement, so it works at any screen size.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.

## Similar

- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.
- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.
- [Vitral](portfolio-vitral.md): web designer portfolio. Pages around the title like pieces of stained glass, turning as you scroll.
- [Contraluz](fotografia-contraluz.md): photography portfolio. The lens opens, the portrait stands against the sun and the photos slide on the table.

Paths from the catalog root: https://studio.enriquefernandes.com/
