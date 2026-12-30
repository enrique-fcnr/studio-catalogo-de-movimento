# Nítida

Eyewear shop. Page, made-up brand for design study.

The screen starts out of focus; inside the lens, everything is sharp.

- Live page: https://studio.enriquefernandes.com/modelos/en/otica-nitida.html
- Code: `modelos/en/otica-nitida.html`
- Português: `fichas/otica-nitida.md`

## Colors

- background: `#f4f1ea`
- text: `#1b1b1f`
- brand: `#2f6b5e`
- accent: `#f2a65a`
- surface: `#e4e1db`

## Type

Headings: Archivo narrow, weight 620, body: DM Sans, corners of 40px.

## Sections, in order

1. **Revealing cursor.** A circle follows the cursor and shows the other version of scene and text. "Looks like this?" Effect: 22 Cursor that reveals the other version.
2. **Changing showcase.** Switching versions changes background, name, text and object. "Three frames" Effect: 18 Name behind the product, with flavor switch.
3. **Text out of blur.** A short line comes into focus word by word. "Read the bus before it goes by" Effect: 17 Text that comes out of blur.
4. **Before and after.** A draggable line divides the two versions. "Near and far in the same lens" Effect: 15 Beam that transforms.
5. **Route on the map.** The path draws itself and lights each stop. "From exam to face" Effect: 10 Line that draws itself and guides.
6. **Name in dots.** The name in print dots that move away from the cursor. "Come and see" Effect: 37 Name in halftone dots.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **22 Cursor that reveals the other version** (`efeitos/en/22-cursor-revela.html`): The cursor paints a canvas mask that fades on its own. The second image only shows where the mask is. Bubbles of different sizes give the ink edge.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.

## Similar

- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Subsolo](perfume-subsolo.md): perfumery. The page goes down through the soil following a root to the bottle.
- [Polido](detalhamento-polido.md): car detailing. A cloth of light moves over the bodywork and the scratch is gone.
- [Grão](estudio-ia-grao.md): ai image studio. The landscape is printed in dots and a typed line becomes three images.

Paths from the catalog root: https://studio.enriquefernandes.com/
