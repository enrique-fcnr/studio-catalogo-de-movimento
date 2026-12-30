# Esteio

Custom software. Page, made-up brand for design study.

The system splits into layers and each one says what it does.

- Live page: https://studio.enriquefernandes.com/modelos/en/software-esteio.html
- Code: `modelos/en/software-esteio.html`
- Português: `fichas/software-esteio.md`

## Colors

- background: `#ffffff`
- text: `#14151a`
- brand: `#ff5a1f`
- accent: `#14151a`
- surface: `#f3f3f1`

## Type

Headings: Host Grotesk 500, body: Host Grotesk, corners of 8px.

## Sections, in order

1. **Layered landscape.** Title between sky and hill; each layer moves at its own speed and the panel rises from behind. "A system that holds the operation" Effect: 12 Panel that rises from behind the hill.
2. **Object that opens.** The object splits into slices and each part gets a caption. "A system from the inside" Effect: 11 Product that opens into layers.
3. **Word drum.** Words roll on a cylinder next to a fixed phrase. "We build for" Effect: 61 Drum of images.
4. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "Pieces that already work" Effect: 33 Product interface at work.
5. **Stacking cards.** Each card covers the previous one, which steps back a little. "How we deliver" Effect: 06 Stacking cards.
6. **Opening questions.** One answer at a time. "Before you sign"
7. **Name in dots.** The name in print dots that move away from the cursor. "Tell us the problem, not the solution" Effect: 37 Name in halftone dots.

## Effects

- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.

## Similar

- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.
- [Cunho](cripto-cunho.md): digital coin wallet. The coin drops on the name, squashes the letters and then opens into layers.
- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.
- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.

Paths from the catalog root: https://studio.enriquefernandes.com/
