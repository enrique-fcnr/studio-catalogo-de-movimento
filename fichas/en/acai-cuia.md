# Cuia

Açaí shop. Page, made-up brand for design study.

The bowl spins in the middle of the page and takes whatever toppings you choose.

- Live page: https://studio.enriquefernandes.com/modelos/en/acai-cuia.html
- Code: `modelos/en/acai-cuia.html`
- Português: `fichas/acai-cuia.md`

## Colors

- background: `#3a0f3d`
- text: `#ffeef7`
- brand: `#ffcf3a`
- accent: `#e0457b`
- surface: `#4b1850`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 30px.

## Sections, in order

1. **Stickers that run away.** Cut-out stickers float and move away from the cursor. "Purple to the last spoonful" Effect: 48 Stickers that dodge the cursor.
2. **Facts around the object.** The object turns slightly in the center with facts tied to it. "What it is made of" Effect: 63 Facts around the object.
3. **Build your own.** Each click puts an item in the box and adds the price. "On top" Effect: 58 Build your own.
4. **Plans.** Prices side by side, with a monthly and yearly switch. "Size of your hunger"
5. **Word drum.** Words roll on a cylinder next to a fixed phrase. "Goes with" Effect: 61 Drum of images.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "The last spoon is mine" Effect: 43 Pieces that fall and pile up.

## Effects

- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **48 Stickers that dodge the cursor** (`efeitos/en/48-adesivos-que-fogem.html`): Each sticker keeps its home position and is pushed away from the cursor, with force that drops with distance; a spring brings it back. The white edge is a repeated drop-shadow, so it works with any drawing on a transparent background.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Caroço](sucos-caroco.md): fresh juices. The bottle changes fruit and the whole screen changes color with it.
- [Glacê](confeitaria-glace.md): pastry shop. Sweets become stickers that run from the cursor, and the box fills up with each click.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.

Paths from the catalog root: https://studio.enriquefernandes.com/
