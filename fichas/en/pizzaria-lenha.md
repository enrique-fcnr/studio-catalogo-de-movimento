# Lenha

Pizzeria. Page, made-up brand for design study.

The pizza turns in the center, changes flavor and ends as a receipt.

- Live page: https://studio.enriquefernandes.com/modelos/en/pizzaria-lenha.html
- Code: `modelos/en/pizzaria-lenha.html`
- Português: `fichas/pizzaria-lenha.md`

## Colors

- background: `#f6ead6`
- text: `#2a120c`
- brand: `#d23a1e`
- accent: `#f0b23c`
- surface: `#e7dac7`

## Type

Headings: Archivo weight 900, body: DM Sans, corners of 0px.

## Sections, in order

1. **Name behind the product.** The name fills the screen, the product stands in front, and switching versions changes color, line and object. "Choose a flavor" Effect: 18 Name behind the product, with flavor switch.
2. **Facts around the object.** The object turns slightly in the center with facts tied to it. "What holds up the slice" Effect: 63 Facts around the object.
3. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
4. **Build your own.** Each click puts an item in the box and adds the price. "Eight slices, your call" Effect: 58 Build your own.
5. **Printing receipt.** A receipt leaves the printer line by line. "A Friday bill" Effect: 65 Tear-off coupon.
6. **Giant name at the end.** The name closes the page edge to edge. "Save the crust" Effect: 16 Footer with the giant name.

## Effects

- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.
- **65 Tear-off coupon** (`efeitos/en/65-cupom-que-destaca.html`): The stub turns around the last hole of the perforation while pulled. Past 90 px it comes loose and falls; before that, it returns. The perforated edge is a mask of circles. Enter also tears it.

## Similar

- [Poeira](carro-poeira.md): off-road launch. The off-roader changes color in front of the name and you choose what goes on the roof.
- [Caroço](sucos-caroco.md): fresh juices. The bottle changes fruit and the whole screen changes color with it.
- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Hashi](japones-hashi.md): japanese restaurant. Plates priced by color: take up to six and the bill adds itself up.

Paths from the catalog root: https://studio.enriquefernandes.com/
