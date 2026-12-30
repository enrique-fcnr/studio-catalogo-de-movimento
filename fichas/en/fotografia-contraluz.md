# Contraluz

Photography portfolio. Page, made-up brand for design study.

The lens opens, the portrait stands against the sun and the photos slide on the table.

- Live page: https://studio.enriquefernandes.com/modelos/en/fotografia-contraluz.html
- Code: `modelos/en/fotografia-contraluz.html`
- Português: `fichas/fotografia-contraluz.md`

## Colors

- background: `#f4efe6`
- text: `#17120f`
- brand: `#c9341f`
- accent: `#e9a13b`
- surface: `#e3ded6`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 0px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "Wait for the sun" Effect: 03 Window that grows to full screen.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
3. **Loose grid.** Images of different sizes with space between them. "Series"
4. **Photos to drag.** Loose photos on a table that slide with momentum. "Contact prints" Effect: 56 Loose photos to drag.
5. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
6. **Calendar with times.** Day and time as buttons, confirmed on the button itself. "Book before sunset" Effect: 27 Button that narrates the submission.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **56 Loose photos to drag** (`efeitos/en/56-fotos-soltas.html`): Each photo comes to the front when picked up, straightens while held and tilts again when dropped. Positions are percentages of the table, so they survive a change in screen size.

## Similar

- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.
- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Hashi](japones-hashi.md): japanese restaurant. Plates priced by color: take up to six and the bill adds itself up.
- [Doca](cargas-doca.md): freight transport. Truck, road and box slip into the headline, and the route draws itself to the delivery.

Paths from the catalog root: https://studio.enriquefernandes.com/
