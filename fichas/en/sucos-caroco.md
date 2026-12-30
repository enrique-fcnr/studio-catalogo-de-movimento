# Caroço

Fresh juices. Page, made-up brand for design study.

The bottle changes fruit and the whole screen changes color with it.

- Live page: https://studio.enriquefernandes.com/modelos/en/sucos-caroco.html
- Code: `modelos/en/sucos-caroco.html`
- Português: `fichas/sucos-caroco.md`

## Colors

- background: `#fff5e0`
- text: `#23150d`
- brand: `#ff7a1a`
- accent: `#3f9b4b`
- surface: `#efe4d0`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 28px.

## Sections, in order

1. **Name behind the product.** The name fills the screen, the product stands in front, and switching versions changes color, line and object. "Pick a fruit" Effect: 18 Name behind the product, with flavor switch.
2. **Word drum.** Words roll on a cylinder next to a fixed phrase. "Contains" Effect: 61 Drum of images.
3. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Inside one bottle" Effect: 63 Facts around the object.
4. **Route on the map.** The path draws itself and lights each stop. "From tree to gate" Effect: 10 Line that draws itself and guides.
5. **Build your own.** Each click puts an item in the box and adds the price. "This week’s crate" Effect: 58 Build your own.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "Mind the seed" Effect: 43 Pieces that fall and pile up.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Cuia](acai-cuia.md): açaí shop. The bowl spins in the middle of the page and takes whatever toppings you choose.
- [Lenha](pizzaria-lenha.md): pizzeria. The pizza turns in the center, changes flavor and ends as a receipt.
- [Poeira](carro-poeira.md): off-road launch. The off-roader changes color in front of the name and you choose what goes on the roof.
- [Glacê](confeitaria-glace.md): pastry shop. Sweets become stickers that run from the cursor, and the box fills up with each click.

Paths from the catalog root: https://studio.enriquefernandes.com/
