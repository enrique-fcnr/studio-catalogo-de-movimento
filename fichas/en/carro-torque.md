# Torque

Sports car. Page, made-up brand for design study.

The car sits in front of the name and changes color; the numbers run like an odometer.

- Live page: https://studio.enriquefernandes.com/modelos/en/carro-torque.html
- Code: `modelos/en/carro-torque.html`
- Português: `fichas/carro-torque.md`

## Colors

- background: `#111214`
- text: `#f1f1ec`
- brand: `#ff3b1f`
- accent: `#c4c8ce`
- surface: `#222324`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 2px.

## Sections, in order

1. **Name behind the product.** The name fills the screen, the product stands in front, and switching versions changes color, line and object. "Paint color" Effect: 18 Name behind the product, with flavor switch.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. "Six gears, one extra pedal and no screen where the rev counter goes." Effect: 01 Text that lights up.
3. **Rolling numbers.** Big numbers that count up when they appear. "Measured, not promised" Effect: 21 Rolling numbers.
4. **Facts around the object.** The object turns slightly in the center with facts tied to it. "The main instrument" Effect: 63 Facts around the object.
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Contact request.** Short form, sent by button or by dragging. "Drive before deciding" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Escape](relogio-escape.md): watchmaking. Pure black. The watch opens in layers and each part says its name.
- [Hashi](japones-hashi.md): japanese restaurant. Plates priced by color: take up to six and the bill adds itself up.
- [Farol](carro-farol.md): luxury cars. Black screen; a round headlight opens like an iris and reveals the car.
- [Alambique](cachaca-alambique.md): cachaça distillery. A line runs down like a drop, from cane to barrel, and links the stages.

Paths from the catalog root: https://studio.enriquefernandes.com/
