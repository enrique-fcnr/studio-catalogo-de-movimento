# Marfim

Dental practice. Page, made-up brand for design study.

A title with images inside and an appointment explained as a chat.

- Live page: https://studio.enriquefernandes.com/modelos/en/dentista-marfim.html
- Code: `modelos/en/dentista-marfim.html`
- Português: `fichas/dentista-marfim.md`

## Colors

- background: `#ffffff`
- text: `#14342b`
- brand: `#1f9d6b`
- accent: `#d9f26b`
- surface: `#eef6f1`

## Type

Headings: DM Sans 650, body: DM Sans, corners of 24px.

## Sections, in order

1. **Images inside the title.** The title fills the screen in steps, with images growing between words. Effect: 54 Image inside the title.
2. **Text out of blur.** A short line comes into focus word by word. "First we talk. Then you open your mouth" Effect: 17 Text that comes out of blur.
3. **Opening strips.** Narrow panels where one opens and the others step back. "What brought you here?" Effect: 30 Photo strip that opens.
4. **Deck to drag.** Testimonials in a pile you swipe away. "In the next chair" Effect: 32 Draggable deck.
5. **Opening questions.** One answer at a time. "Go ahead and ask"
6. **Calendar with times.** Day and time as buttons, confirmed on the button itself. "There are openings this week" Effect: 27 Button that narrates the submission.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **32 Draggable deck** (`efeitos/en/32-baralho.html`): The front card follows the finger and turns a little. Thrown far or fast, it goes around and slips behind the pile; the others move up one place.
- **54 Image inside the title** (`efeitos/en/54-imagem-no-titulo.html`): The image lives in a span with its height in em, so it follows the letter on any screen. Scrolling opens the width of each one, one after another, and neighbouring words make room by themselves.

## Similar

- [Doca](cargas-doca.md): freight transport. Truck, road and box slip into the headline, and the route draws itself to the delivery.
- [Burburinho](marketing-burburinho.md): content marketing. Images slip into the sentence and a wheel of words never stops talking.
- [Mirante](imoveis-mirante.md): high-end real estate. An arch frames the sunset and grows until it fills the screen.
- [Derme](clinica-derme.md): skin clinic. An arch grows into the room, with frank words instead of promises.

Paths from the catalog root: https://studio.enriquefernandes.com/
