# Bancada

Custom kitchens. Page, made-up brand for design study.

The sketch becomes a finished kitchen as you drag the line.

- Live page: https://studio.enriquefernandes.com/modelos/en/cozinhas-bancada.html
- Code: `modelos/en/cozinhas-bancada.html`
- Português: `fichas/cozinhas-bancada.md`

## Colors

- background: `#fbf8f3`
- text: `#2a211c`
- brand: `#b8532f`
- accent: `#93a58a`
- surface: `#ebe8e3`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 8px.

## Sections, in order

1. **Opening that becomes a card.** The full scene shrinks into a card holding the next line. "The kitchen is where the party ends" Effect: 05 Hero that shrinks into a card.
2. **Before and after.** A draggable line divides the two versions. "From pencil to counter" Effect: 15 Beam that transforms.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "Six weeks" Effect: 09 Pinned scene with steps.
4. **Opening strips.** Narrow panels where one opens and the others step back. "What it is made of" Effect: 30 Photo strip that opens.
5. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "Meters of counter" Effect: 29 Ruler with momentum.
6. **Call with picture.** A large call next to a scene. "Invite us for coffee"

## Effects

- **05 Hero that shrinks into a card** (`efeitos/en/05-hero-encolhe.html`): The full photo shrinks to the exact size of the middle card, and the neighbors come in from the sides slightly late.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.

## Similar

- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Quilate](banco-quilate.md): digital bank. The name turns to liquid metal and the reflection follows the cursor.
- [Giro](oficina-giro.md): auto repair shop. The garage door rolls up like a shutter and the rev counter explains each dashboard warning.
- [Alicerce](construtora-alicerce.md): construction company. The site fills the screen, shrinks into a card and moves on in stages with a pinned scene.

Paths from the catalog root: https://studio.enriquefernandes.com/
