# Vão

Architecture office. Page, made-up brand for design study.

A door opens in the white wall; behind it, the finished house.

- Live page: https://studio.enriquefernandes.com/modelos/en/arquitetura-vao.html
- Code: `modelos/en/arquitetura-vao.html`
- Português: `fichas/arquitetura-vao.md`

## Colors

- background: `#e8e6e1`
- text: `#1c1c1a`
- brand: `#b5491f`
- accent: `#9aa39a`
- surface: `#d9d7d2`

## Type

Headings: Host Grotesk 300, body: Host Grotesk, corners of 0px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "Empty space is designed too" Effect: 03 Window that grows to full screen.
2. **Text out of blur.** A short line comes into focus word by word. "A good wall is one that did not need to exist" Effect: 17 Text that comes out of blur.
3. **Big list with image.** Huge names; the image follows the cursor. "Works" Effect: 23 Big list with a photo on the cursor.
4. **Before and after.** A draggable line divides the two versions. "Line and concrete" Effect: 15 Beam that transforms.
5. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
6. **Opening strips.** Narrow panels where one opens and the others step back. "Three concerns" Effect: 30 Photo strip that opens.
7. **Call with picture.** A large call next to a scene. "Bring the land"

## Effects

- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **15 Beam that transforms** (`efeitos/en/15-varredura.html`): Two versions of the same image, one over the other. The top one is cut by clip-path at the position of a bright beam. It can be dragged too.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.

## Similar

- [Pilares](advocacia-pilares.md): law firm. A stone column opens into four parts, one for each practice area.
- [Mirante](imoveis-mirante.md): high-end real estate. An arch frames the sunset and grows until it fills the screen.
- [Farol](carro-farol.md): luxury cars. Black screen; a round headlight opens like an iris and reveals the car.
- [Derme](clinica-derme.md): skin clinic. An arch grows into the room, with frank words instead of promises.

Paths from the catalog root: https://studio.enriquefernandes.com/
