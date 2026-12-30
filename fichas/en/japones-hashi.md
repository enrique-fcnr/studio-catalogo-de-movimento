# Hashi

Japanese restaurant. Page, made-up brand for design study.

Plates priced by color: take up to six and the bill adds itself up.

- Live page: https://studio.enriquefernandes.com/modelos/en/japones-hashi.html
- Code: `modelos/en/japones-hashi.html`
- Português: `fichas/japones-hashi.md`

## Colors

- background: `#f4efe6`
- text: `#141414`
- brand: `#c8102e`
- accent: `#2f4f4a`
- surface: `#e3dfd6`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 4px.

## Sections, in order

1. **Split poster.** Text on one side, image on the other, three short facts. "Twelve seats at the counter"
2. **Build your own.** Each click puts an item in the box and adds the price. "The plates are passing" Effect: 58 Build your own.
3. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
4. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "A night at the counter" Effect: 57 A day by the hour.
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Calendar with times.** Day and time as buttons, confirmed on the button itself. "Two nights open" Effect: 27 Button that narrates the submission.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.

## Similar

- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.
- [Lenha](pizzaria-lenha.md): pizzeria. The pizza turns in the center, changes flavor and ends as a receipt.
- [Poeira](carro-poeira.md): off-road launch. The off-roader changes color in front of the name and you choose what goes on the roof.
- [Eclipse](observatorio-eclipse.md): astronomical observatory. The cursor is the moon: wherever it passes, day becomes night.

Paths from the catalog root: https://studio.enriquefernandes.com/
