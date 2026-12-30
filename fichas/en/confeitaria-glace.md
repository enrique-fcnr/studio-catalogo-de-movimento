# Glacê

Pastry shop. Page, made-up brand for design study.

Sweets become stickers that run from the cursor, and the box fills up with each click.

- Live page: https://studio.enriquefernandes.com/modelos/en/confeitaria-glace.html
- Code: `modelos/en/confeitaria-glace.html`
- Português: `fichas/confeitaria-glace.md`

## Colors

- background: `#fff4e4`
- text: `#3b1420`
- brand: `#ff6f91`
- accent: `#ffd95a`
- surface: `#ffe3d6`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 26px.

## Sections, in order

1. **Stickers that run away.** Cut-out stickers float and move away from the cursor. "Dessert before lunch" Effect: 48 Stickers that dodge the cursor.
2. **Product grid.** Products in a grid, with sizes or a detail on hover. "On the counter today"
3. **Build your own.** Each click puts an item in the box and adds the price. "Fill your box" Effect: 58 Build your own.
4. **Word drum.** Words roll on a cylinder next to a fixed phrase. "Smells like" Effect: 61 Drum of images.
5. **Opening questions.** One answer at a time. "Before you order"
6. **Giant name at the end.** The name closes the page edge to edge. "Save the last bite" Effect: 16 Footer with the giant name.

## Effects

- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **48 Stickers that dodge the cursor** (`efeitos/en/48-adesivos-que-fogem.html`): Each sticker keeps its home position and is pushed away from the cursor, with force that drops with distance; a spring brings it back. The white edge is a repeated drop-shadow, so it works with any drawing on a transparent background.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.

## Similar

- [Cuia](acai-cuia.md): açaí shop. The bowl spins in the middle of the page and takes whatever toppings you choose.
- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Caroço](sucos-caroco.md): fresh juices. The bottle changes fruit and the whole screen changes color with it.

Paths from the catalog root: https://studio.enriquefernandes.com/
