# Doca

Freight transport. Page, made-up brand for design study.

Truck, road and box slip into the headline, and the route draws itself to the delivery.

- Live page: https://studio.enriquefernandes.com/modelos/en/cargas-doca.html
- Code: `modelos/en/cargas-doca.html`
- Português: `fichas/cargas-doca.md`

## Colors

- background: `#eae7dd`
- text: `#14202b`
- brand: `#d9451e`
- accent: `#2a6f8f`
- surface: `#dad8d0`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 0px.

## Sections, in order

1. **Images inside the title.** The title fills the screen in steps, with images growing between words. Effect: 54 Image inside the title.
2. **Word belt.** Strips of text run and lean with the scroll. Effect: 35 Marquees that feel the scroll.
3. **Route on the map.** The path draws itself and lights each stop. "From Santos to Belém" Effect: 10 Line that draws itself and guides.
4. **Opening strips.** Narrow panels where one opens and the others step back. "The right truck" Effect: 30 Photo strip that opens.
5. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
6. **Contact request.** Short form, sent by button or by dragging. "How heavy is it?" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **35 Marquees that feel the scroll** (`efeitos/en/35-esteiras.html`): Two bands move on their own in opposite directions. Scroll speed accelerates, reverses and tilts them a little. They stop under the cursor and for those who ask for less motion.
- **54 Image inside the title** (`efeitos/en/54-imagem-no-titulo.html`): The image lives in a span with its height in em, so it follows the letter on any screen. Scrolling opens the width of each one, one after another, and neighbouring words make room by themselves.

## Similar

- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.
- [Marfim](dentista-marfim.md): dental practice. A title with images inside and an appointment explained as a chat.
- [Arara](streetwear-arara.md): street fashion. Pieces run between the words and the showcase stops at one at a time.
- [Torque](carro-torque.md): sports car. The car sits in front of the name and changes color; the numbers run like an odometer.

Paths from the catalog root: https://studio.enriquefernandes.com/
