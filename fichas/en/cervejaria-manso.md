# Manso

Craft brewery. Page, made-up brand for design study.

Three beers, three screen colors. The can switches in the center and each flavor gets its own place.

- Live page: https://studio.enriquefernandes.com/modelos/en/cervejaria-manso.html
- Code: `modelos/en/cervejaria-manso.html`
- Português: `fichas/cervejaria-manso.md`

## Colors

- background: `#f3e7cf`
- text: `#1d1a16`
- brand: `#c8401f`
- accent: `#f2b134`
- surface: `#e3d8c1`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 4px.

## Sections, in order

1. **Name behind the product.** The name fills the screen, the product stands in front, and switching versions changes color, line and object. "Pick your beer" Effect: 18 Name behind the product, with flavor switch.
2. **Opening strips.** Narrow panels where one opens and the others step back. "Each one has its place" Effect: 30 Photo strip that opens.
3. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
4. **Object that opens.** The object splits into slices and each part gets a caption. "What is inside" Effect: 11 Product that opens into layers.
5. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "There is Manso near you" Effect: 43 Pieces that fall and pile up.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.

## Similar

- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Parafuso](conserto-parafuso.md): phone repair. The phone comes apart on screen, screw by screw, and returns whole.
- [Capuz](moda-capuz.md): hoodie brand. One hoodie, three colors, and the piece opens into hood, chest, pocket and cuff.

Paths from the catalog root: https://studio.enriquefernandes.com/
