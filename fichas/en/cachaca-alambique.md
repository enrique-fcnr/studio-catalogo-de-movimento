# Alambique

Cachaça distillery. Page, made-up brand for design study.

A line runs down like a drop, from cane to barrel, and links the stages.

- Live page: https://studio.enriquefernandes.com/modelos/en/cachaca-alambique.html
- Code: `modelos/en/cachaca-alambique.html`
- Português: `fichas/cachaca-alambique.md`

## Colors

- background: `#1d140c`
- text: `#f5e6cb`
- brand: `#d98e2b`
- accent: `#5d7a3a`
- surface: `#2d241a`

## Type

Headings: EB Garamond 700, body: DM Sans, corners of 2px.

## Sections, in order

1. **Opening that becomes a card.** The full scene shrinks into a card holding the next line. "Slow is the secret" Effect: 05 Hero that shrinks into a card.
2. **Guiding line.** A line draws itself and passes through each stop. "The path of the drop" Effect: 10 Line that draws itself and guides.
3. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
4. **Changing showcase.** Switching versions changes background, name, text and object. "Three woods" Effect: 18 Name behind the product, with flavor switch.
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Come up the hill" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **05 Hero that shrinks into a card** (`efeitos/en/05-hero-encolhe.html`): The full photo shrinks to the exact size of the middle card, and the neighbors come in from the sides slightly late.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.

## Similar

- [Escape](relogio-escape.md): watchmaking. Pure black. The watch opens in layers and each part says its name.
- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Subsolo](perfume-subsolo.md): perfumery. The page goes down through the soil following a root to the bottle.
- [Nevasca](inverno-nevasca.md): winter clothing. The jacket sits in front of the name and a cold ruler tells how much warmth you need.

Paths from the catalog root: https://studio.enriquefernandes.com/
