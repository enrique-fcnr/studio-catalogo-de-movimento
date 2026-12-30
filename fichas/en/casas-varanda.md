# Varanda

Housing development. Page, made-up brand for design study.

The camera flies in, crosses the living room and leaves through the porch.

- Live page: https://studio.enriquefernandes.com/modelos/en/casas-varanda.html
- Code: `modelos/en/casas-varanda.html`
- Português: `fichas/casas-varanda.md`

## Colors

- background: `#f7f1e5`
- text: `#20352b`
- brand: `#c4633a`
- accent: `#8fb08c`
- surface: `#e7e3d7`

## Type

Headings: Archivo narrow, weight 620, body: DM Sans, corners of 20px.

## Sections, in order

1. **Continuous flight.** The camera moves from one scene to the next without a cut, one line per stop. Effect: 02 Scroll-driven video with chapters.
2. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
3. **Opening strips.** Narrow panels where one opens and the others step back. "Two plans and a backyard" Effect: 30 Photo strip that opens.
4. **Loose grid.** Images of different sizes with space between them. "A Sunday here"
5. **Calendar with times.** Day and time as buttons, confirmed on the button itself. "Come on a sunny day" Effect: 27 Button that narrates the submission.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Leave the door open" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **02 Scroll-driven video with chapters** (`efeitos/en/02-video-na-rolagem.html`): The scroll picks the frame from an image sequence drawn on canvas. The lines come and go at fixed stretches of the way.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.

## Similar

- [Restinga](lancamento-restinga.md): beachfront launch. The camera goes from the sea to the bedroom with no cuts, and the plan list shows each picture at the cursor.
- [Nascente](pousada-nascente.md): forest lodge. One single flight: leaves the bedroom, passes the pool and rises to the forest.
- [Escuna](nautica-escuna.md): boat trips. The camera crosses different seas and the route draws itself from island to island.
- [Mirante](imoveis-mirante.md): high-end real estate. An arch frames the sunset and grows until it fills the screen.

Paths from the catalog root: https://studio.enriquefernandes.com/
