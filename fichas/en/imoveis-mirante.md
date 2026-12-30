# Mirante

High-end real estate. Page, made-up brand for design study.

An arch frames the sunset and grows until it fills the screen.

- Live page: https://studio.enriquefernandes.com/modelos/en/imoveis-mirante.html
- Code: `modelos/en/imoveis-mirante.html`
- Português: `fichas/imoveis-mirante.md`

## Colors

- background: `#f3eadc`
- text: `#2b211b`
- brand: `#a8603a`
- accent: `#d9b98a`
- surface: `#e4dbce`

## Type

Headings: Archivo thin, weight 280, body: DM Sans, corners of 0px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "Twelve houses, one horizon" Effect: 03 Window that grows to full screen.
2. **Text out of blur.** A short line comes into focus word by word. "We only show houses we would live in" Effect: 17 Text that comes out of blur.
3. **Loose grid.** Images of different sizes with space between them. "Available now"
4. **Opening strips.** Narrow panels where one opens and the others step back. "One from inside" Effect: 30 Photo strip that opens.
5. **Calendar with times.** Day and time as buttons, confirmed on the button itself. "Visits at 5 pm" Effect: 27 Button that narrates the submission.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Come watch the sun go down" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.

## Similar

- [Barrica](vinicola-barrica.md): winery. The cellar opens as an arch and each month of the grape changes the screen color.
- [Nascente](pousada-nascente.md): forest lodge. One single flight: leaves the bedroom, passes the pool and rises to the forest.
- [Derme](clinica-derme.md): skin clinic. An arch grows into the room, with frank words instead of promises.
- [Vão](arquitetura-vao.md): architecture office. A door opens in the white wall; behind it, the finished house.

Paths from the catalog root: https://studio.enriquefernandes.com/
