# Gema

Jewelry. Page, made-up brand for design study.

Loose dots form the stone and then the ring; the stone opens into named parts.

- Live page: https://studio.enriquefernandes.com/modelos/en/joalheria-gema.html
- Code: `modelos/en/joalheria-gema.html`
- Português: `fichas/joalheria-gema.md`

## Colors

- background: `#0f1413`
- text: `#f0ede4`
- brand: `#4fc3a1`
- accent: `#d9b36a`
- surface: `#202423`

## Type

Headings: Archivo thin, weight 280, body: DM Sans, corners of 0px.

## Sections, in order

1. **Dots that become shapes.** Thousands of dots build an object and, on scroll, turn into the next one. Effect: 36 Particles that become shapes.
2. **Object that opens.** The object splits into slices and each part gets a caption. "Fifty-seven facets" Effect: 11 Product that opens into layers.
3. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
4. **Changing showcase.** Switching versions changes background, name, text and object. "Ready" Effect: 18 Name behind the product, with flavor switch.
5. **Pinned scene with steps.** The image stays put and changes with the active step. "Made to measure" Effect: 09 Pinned scene with steps.
6. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **36 Particles that become shapes** (`efeitos/en/36-particulas.html`): The dots come from reading the pixels of each shape. The scroll blends the current shape with the next, with a detour midway, and the cursor pushes them.

## Similar

- [Escape](relogio-escape.md): watchmaking. Pure black. The watch opens in layers and each part says its name.
- [Estalo](software-estalo.md): software development. Particles gather into a system, a rocket and a handshake.
- [Cunho](cripto-cunho.md): digital coin wallet. The coin drops on the name, squashes the letters and then opens into layers.
- [Manso](cervejaria-manso.md): craft brewery. Three beers, three screen colors. The can switches in the center and each flavor gets its own place.

Paths from the catalog root: https://studio.enriquefernandes.com/
