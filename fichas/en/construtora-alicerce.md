# Alicerce

Construction company. Page, made-up brand for design study.

The site fills the screen, shrinks into a card and moves on in stages with a pinned scene.

- Live page: https://studio.enriquefernandes.com/modelos/en/construtora-alicerce.html
- Code: `modelos/en/construtora-alicerce.html`
- Português: `fichas/construtora-alicerce.md`

## Colors

- background: `#efede6`
- text: `#1f2320`
- brand: `#f2a900`
- accent: `#4b6b7d`
- surface: `#dfded7`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 0px.

## Sections, in order

1. **Opening that becomes a card.** The full scene shrinks into a card holding the next line. "From the ground up" Effect: 05 Hero that shrinks into a card.
2. **Pinned scene with steps.** The image stays put and changes with the active step. "The site in five floors" Effect: 09 Pinned scene with steps.
3. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
4. **Loose grid.** Images of different sizes with space between them. "Delivered"
5. **Contact request.** Short form, sent by button or by dragging. "How much does it cost?" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
6. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **05 Hero that shrinks into a card** (`efeitos/en/05-hero-encolhe.html`): The full photo shrinks to the exact size of the middle card, and the neighbors come in from the sides slightly late.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.

## Similar

- [Veredito](advogado-veredito.md): trial law. Blank sheets and one word at a time, as in a trial.
- [Doca](cargas-doca.md): freight transport. Truck, road and box slip into the headline, and the route draws itself to the delivery.
- [Restinga](lancamento-restinga.md): beachfront launch. The camera goes from the sea to the bedroom with no cuts, and the plan list shows each picture at the cursor.
- [Estalo](software-estalo.md): software development. Particles gather into a system, a rocket and a handshake.

Paths from the catalog root: https://studio.enriquefernandes.com/
