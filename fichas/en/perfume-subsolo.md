# Subsolo

Perfumery. Page, made-up brand for design study.

The page goes down through the soil following a root to the bottle.

- Live page: https://studio.enriquefernandes.com/modelos/en/perfume-subsolo.html
- Code: `modelos/en/perfume-subsolo.html`
- Português: `fichas/perfume-subsolo.md`

## Colors

- background: `#0c1512`
- text: `#e6efe4`
- brand: `#55d6a5`
- accent: `#d8a24a`
- surface: `#1c2522`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 4px.

## Sections, in order

1. **Living light with grain.** Slow patches of light with grain, and a title coming out of blur. "Perfume born under the ground" Effect: 39 Living light with grain, 17 Text that comes out of blur.
2. **Guiding line.** A line draws itself and passes through each stop. "Follow the root" Effect: 10 Line that draws itself and guides.
3. **Object that opens.** The object splits into slices and each part gets a caption. "Top to bottom" Effect: 11 Product that opens into layers.
4. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
5. **Changing showcase.** Switching versions changes background, name, text and object. "Three bottles" Effect: 18 Name behind the product, with flavor switch.
6. **Call with picture.** A large call next to a scene. "Smell it before you buy"

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **18 Name behind the product, with flavor switch** (`efeitos/en/18-nome-atras.html`): Three layers: giant name, product, details. Each variation changes background, product color and name; the letters come in stretched from below, and the product does a short spin.
- **39 Living light with grain** (`efeitos/en/39-luz-com-grao.html`): A single-pass shader: noise bent by noise, three colors and grain on top, which prevents gradient banding. The cursor pulls the light. Runs at half resolution.

## Similar

- [Âmbar](perfume-ambar.md): niche perfumery. Warm moving light in the background and the scent notes orbiting the bottle.
- [Alambique](cachaca-alambique.md): cachaça distillery. A line runs down like a drop, from cane to barrel, and links the stages.
- [Escape](relogio-escape.md): watchmaking. Pure black. The watch opens in layers and each part says its name.
- [Nevasca](inverno-nevasca.md): winter clothing. The jacket sits in front of the name and a cold ruler tells how much warmth you need.

Paths from the catalog root: https://studio.enriquefernandes.com/
