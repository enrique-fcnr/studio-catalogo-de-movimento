# Respiro

Online therapy. Page, made-up brand for design study.

Layered landscape: the video call rises from the hill and the sky darkens to the end.

- Live page: https://studio.enriquefernandes.com/modelos/en/psicologia-respiro.html
- Code: `modelos/en/psicologia-respiro.html`
- Português: `fichas/psicologia-respiro.md`

## Colors

- background: `#eaf4ef`
- text: `#1d3a3a`
- brand: `#2f7d6b`
- accent: `#f3a8a0`
- surface: `#dbe6e1`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 28px.

## Sections, in order

1. **Layered landscape.** Title between sky and hill; each layer moves at its own speed and the panel rises from behind. "Speak at your own pace" Effect: 12 Panel that rises from behind the hill.
2. **Text out of blur.** A short line comes into focus word by word. "You do not have to arrive knowing what to say" Effect: 17 Text that comes out of blur.
3. **Guiding line.** A line draws itself and passes through each stop. "The first steps" Effect: 10 Line that draws itself and guides.
4. **Focus carousel.** The middle card is sharp and its neighbors are blurred. "Places people pass through" Effect: 62 Carousel with focus.
5. **Plans.** Prices side by side, with a monthly and yearly switch. "Clear price"
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "It can be today" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **62 Carousel with focus** (`efeitos/en/62-carrossel-com-foco.html`): Distance to the centre becomes blur, size and opacity. The strip of cards has real scroll-snap, so fingers, mouse wheel and arrow keys work with no extra code.

## Similar

- [Barrica](vinicola-barrica.md): winery. The cellar opens as an arch and each month of the grape changes the screen color.
- [Escuna](nautica-escuna.md): boat trips. The camera crosses different seas and the route draws itself from island to island.
- [Derme](clinica-derme.md): skin clinic. An arch grows into the room, with frank words instead of promises.
- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.

Paths from the catalog root: https://studio.enriquefernandes.com/
