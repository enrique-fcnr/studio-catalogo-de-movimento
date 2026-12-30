# Âmbar

Niche perfumery. Page, made-up brand for design study.

Warm moving light in the background and the scent notes orbiting the bottle.

- Live page: https://studio.enriquefernandes.com/modelos/en/perfume-ambar.html
- Code: `modelos/en/perfume-ambar.html`
- Português: `fichas/perfume-ambar.md`

## Colors

- background: `#1c0f08`
- text: `#f8e7cf`
- brand: `#e08a2e`
- accent: `#a33d1f`
- surface: `#2d1f17`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 0px.

## Sections, in order

1. **Living light with grain.** Slow patches of light with grain, and a title coming out of blur. "The scent of late afternoon" Effect: 39 Living light with grain, 17 Text that comes out of blur.
2. **Items in orbit.** Items turn in two rings around the main one. "Around the amber" Effect: 60 Items in orbit.
3. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "It changes on skin" Effect: 57 A day by the hour.
4. **Changing showcase.** Switching versions changes background, name, text and object. "The four" Effect: 18 Name behind the product, with flavor switch.
5. **Text out of blur.** A short line comes into focus word by word. "Dab it on your wrist and wait. It speaks softly" Effect: 17 Text that comes out of blur.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Try it at home" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **39 Living light with grain** (`efeitos/en/39-luz-com-grao.html`): A single-pass shader: noise bent by noise, three colors and grain on top, which prevents gradient banding. The cursor pulls the light. Runs at half resolution.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.
- **60 Items in orbit** (`efeitos/en/60-orbita-de-itens.html`): Items travel on tilted ellipses. The sine of the angle decides size, brightness and z-index, which gives the feeling of passing behind. Under the cursor the orbit slows until it almost stops.

## Similar

- [Subsolo](perfume-subsolo.md): perfumery. The page goes down through the soil following a root to the bottle.
- [Correnteza](automacao-correnteza.md): ai automation. Moving light in the background, a sentence that lights up and services orbiting a single flow.
- [Eclipse](observatorio-eclipse.md): astronomical observatory. The cursor is the moon: wherever it passes, day becomes night.
- [Verniz](esmalteria-verniz.md): nail bar. A fan of colors that opens in your hand and one bottle for each mood.

Paths from the catalog root: https://studio.enriquefernandes.com/
