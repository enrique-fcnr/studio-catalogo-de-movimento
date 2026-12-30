# Quilate

Digital bank. Page, made-up brand for design study.

The name turns to liquid metal and the reflection follows the cursor.

- Live page: https://studio.enriquefernandes.com/modelos/en/banco-quilate.html
- Code: `modelos/en/banco-quilate.html`
- Português: `fichas/banco-quilate.md`

## Colors

- background: `#15171b`
- text: `#eceef1`
- brand: `#c8cdd6`
- accent: `#d6b26a`
- surface: `#25272b`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 16px.

## Sections, in order

1. **Chrome word.** The name looks like metal and the reflection runs with the cursor. Effect: 40 Word in liquid chrome.
2. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Eighteen grams" Effect: 63 Facts around the object.
3. **Phone with tabs.** A phone shows the screen of each feature. "Everything in the palm of your hand" Effect: 33 Product interface at work, 09 Pinned scene with steps.
4. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How much does it earn sitting still?" Effect: 29 Ruler with momentum.
5. **Before and after.** A draggable line divides the two versions. "The fee, before and after" Effect: 15 Beam that transforms.
6. **Plans.** Prices side by side, with a monthly and yearly switch. "Two accounts"
7. **Name in dots.** The name in print dots that move away from the cursor. "Open it in six minutes" Effect: 37 Name in halftone dots.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **40 Word in liquid chrome** (`efeitos/en/40-cromo-liquido.html`): The name becomes a blurred texture that acts as relief. The shader reads the slope, reflects light and dark bands that flow, and splits red and blue slightly at the edges.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Giro](oficina-giro.md): auto repair shop. The garage door rolls up like a shutter and the rev counter explains each dashboard warning.
- [Polido](detalhamento-polido.md): car detailing. A cloth of light moves over the bodywork and the scratch is gone.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.
- [Grão](estudio-ia-grao.md): ai image studio. The landscape is printed in dots and a typed line becomes three images.

Paths from the catalog root: https://studio.enriquefernandes.com/
