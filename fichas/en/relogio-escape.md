# Escape

Watchmaking. Page, made-up brand for design study.

Pure black. The watch opens in layers and each part says its name.

- Live page: https://studio.enriquefernandes.com/modelos/en/relogio-escape.html
- Code: `modelos/en/relogio-escape.html`
- Português: `fichas/relogio-escape.md`

## Colors

- background: `#050506`
- text: `#efece6`
- brand: `#c8a26a`
- accent: `#4a5a78`
- surface: `#171617`

## Type

Headings: Archivo thin, weight 280, body: DM Sans, corners of 0px.

## Sections, in order

1. **Split poster.** Text on one side, image on the other, three short facts. "Time makes a sound"
2. **Object that opens.** The object splits into slices and each part gets a caption. "Four floors in nine millimeters" Effect: 11 Product that opens into layers.
3. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
4. **Changing showcase.** Switching versions changes background, name, text and object. "Three dials" Effect: 18 Name behind the product, with flavor switch.
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Contact request.** Short form, sent by button or by dragging. "Join the list" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.

## Similar

- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Alambique](cachaca-alambique.md): cachaça distillery. A line runs down like a drop, from cane to barrel, and links the stages.
- [Nevasca](inverno-nevasca.md): winter clothing. The jacket sits in front of the name and a cold ruler tells how much warmth you need.
- [Subsolo](perfume-subsolo.md): perfumery. The page goes down through the soil following a root to the bottle.

Paths from the catalog root: https://studio.enriquefernandes.com/
