# Nascente

Forest lodge. Page, made-up brand for design study.

One single flight: leaves the bedroom, passes the pool and rises to the forest.

- Live page: https://studio.enriquefernandes.com/modelos/en/pousada-nascente.html
- Code: `modelos/en/pousada-nascente.html`
- Português: `fichas/pousada-nascente.md`

## Colors

- background: `#f2ecdd`
- text: `#22301f`
- brand: `#5b7a3a`
- accent: `#d98b3a`
- surface: `#e2decf`

## Type

Headings: Archivo thin, weight 280, body: DM Sans, corners of 18px.

## Sections, in order

1. **Continuous flight.** The camera moves from one scene to the next without a cut, one line per stop. Effect: 02 Scroll-driven video with chapters.
2. **Text out of blur.** A short line comes into focus word by word. "The loudest noise here is the water" Effect: 17 Text that comes out of blur.
3. **Sideways scroll.** Vertical scroll moves horizontally, with a progress bar. "Four rooms to choose from" Effect: 07 Sideways scroll.
4. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "A day here" Effect: 57 A day by the hour.
5. **Contact request.** Short form, sent by button or by dragging. "When are you coming?" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Pack light" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **02 Scroll-driven video with chapters** (`efeitos/en/02-video-na-rolagem.html`): The scroll picks the frame from an image sequence drawn on canvas. The lines come and go at fixed stretches of the way.
- **07 Sideways scroll** (`efeitos/en/07-rolagem-lateral.html`): The section is as tall as the sideways distance, so 1 px of scroll moves 1 px across. The photos move a little slower than the panels.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.

## Similar

- [Restinga](lancamento-restinga.md): beachfront launch. The camera goes from the sea to the bedroom with no cuts, and the plan list shows each picture at the cursor.
- [Escuna](nautica-escuna.md): boat trips. The camera crosses different seas and the route draws itself from island to island.
- [Varanda](casas-varanda.md): housing development. The camera flies in, crosses the living room and leaves through the porch.
- [Barrica](vinicola-barrica.md): winery. The cellar opens as an arch and each month of the grape changes the screen color.

Paths from the catalog root: https://studio.enriquefernandes.com/
