# Poeira

Off-road launch. Page, made-up brand for design study.

The off-roader changes color in front of the name and you choose what goes on the roof.

- Live page: https://studio.enriquefernandes.com/modelos/en/carro-poeira.html
- Code: `modelos/en/carro-poeira.html`
- Português: `fichas/carro-poeira.md`

## Colors

- background: `#e9dcc3`
- text: `#26190f`
- brand: `#b8481c`
- accent: `#4d6b57`
- surface: `#dacdb6`

## Type

Headings: Archivo wide, weight 900, uppercase, body: DM Sans, corners of 4px.

## Sections, in order

1. **Name behind the product.** The name fills the screen, the product stands in front, and switching versions changes color, line and object. "Choose the color" Effect: 18 Name behind the product, with flavor switch.
2. **Opening strips.** Narrow panels where one opens and the others step back. "Where the asphalt ends" Effect: 30 Photo strip that opens.
3. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Real measurements" Effect: 63 Facts around the object.
4. **Build your own.** Each click puts an item in the box and adds the price. "Bring what you need" Effect: 58 Build your own.
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Giant name at the end.** The name closes the page edge to edge. "Delivery in August" Effect: 16 Footer with the giant name.

## Effects

- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Lenha](pizzaria-lenha.md): pizzeria. The pizza turns in the center, changes flavor and ends as a receipt.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Caroço](sucos-caroco.md): fresh juices. The bottle changes fruit and the whole screen changes color with it.
- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.

Paths from the catalog root: https://studio.enriquefernandes.com/
