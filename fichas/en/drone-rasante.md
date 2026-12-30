# Rasante

Drones. Page, made-up brand for design study.

The drone takes off from the dune and opens into parts on the way.

- Live page: https://studio.enriquefernandes.com/modelos/en/drone-rasante.html
- Code: `modelos/en/drone-rasante.html`
- Português: `fichas/drone-rasante.md`

## Colors

- background: `#efe4cf`
- text: `#22201d`
- brand: `#d9702a`
- accent: `#2f8f8a`
- surface: `#e0d5c2`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 10px.

## Sections, in order

1. **Through the letter.** The camera flies through a letter of the name and lands in the scene. "FLY" Effect: 04 Through the letter.
2. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "One battery, a full day" Effect: 57 A day by the hour.
3. **Object that opens.** The object splits into slices and each part gets a caption. "Four parts, four screws" Effect: 11 Product that opens into layers.
4. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How far does it go?" Effect: 29 Ruler with momentum.
5. **Opening strips.** Narrow panels where one opens and the others step back. "Three ways to film" Effect: 30 Photo strip that opens.
6. **Call with picture.** A large call next to a scene. "Ready for takeoff"

## Effects

- **04 Through the letter** (`efeitos/en/04-letra-janela.html`): A light layer with black text in mix-blend-mode screen lets the photo show only inside the letters. Scaling the layer from the middle of a letter moves the camera through it.
- **11 Product that opens into layers** (`efeitos/en/11-camadas-explodidas.html`): CSS 3D layers move apart on the Z axis and the labels come in with a short line, one at a time. Works for a physical product and for software architecture too.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.

## Similar

- [Ponteiro](relogio-ponteiro.md): wristwatches. You pass through the letter into the sky, and each hour changes the light of the page.
- [Bancada](cozinhas-bancada.md): custom kitchens. The sketch becomes a finished kitchen as you drag the line.
- [Nevasca](inverno-nevasca.md): winter clothing. The jacket sits in front of the name and a cold ruler tells how much warmth you need.
- [Colheita](financas-colheita.md): simple investing. A ruler shows how much each month’s savings grow by harvest time.

Paths from the catalog root: https://studio.enriquefernandes.com/
