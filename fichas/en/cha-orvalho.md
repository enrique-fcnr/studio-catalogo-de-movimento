# Orvalho

Iced tea. Page, made-up brand for design study.

The can drops on the name and the ingredients orbit around it.

- Live page: https://studio.enriquefernandes.com/modelos/en/cha-orvalho.html
- Code: `modelos/en/cha-orvalho.html`
- Português: `fichas/cha-orvalho.md`

## Colors

- background: `#eef7e6`
- text: `#123524`
- brand: `#2f9e5b`
- accent: `#f2c14e`
- surface: `#dee8d7`

## Type

Headings: Archivo weight 900, body: DM Sans, corners of 26px.

## Sections, in order

1. **Object that crushes the name.** The product drops, squashes the name, and color bursts from the hit. Effect: 51 Object that drops and squashes the name.
2. **Items in orbit.** Items turn in two rings around the main one. "What goes in" Effect: 60 Items in orbit.
3. **Focus carousel.** The middle card is sharp and its neighbors are blurred. "Three cans" Effect: 62 Carousel with focus.
4. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
5. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How many cans for the weekend?" Effect: 29 Ruler with momentum.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Drink it before the sun" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **51 Object that drops and squashes the name** (`efeitos/en/51-objeto-esmaga-nome.html`): The object falls with simple gravity. On impact the letters go to 55% of their height and spring back from the baseline, and the screen shakes 8 px. The same spring drives both.
- **60 Items in orbit** (`efeitos/en/60-orbita-de-itens.html`): Items travel on tilted ellipses. The sine of the angle decides size, brightness and z-index, which gives the feeling of passing behind. Under the cursor the orbit slows until it almost stops.
- **62 Carousel with focus** (`efeitos/en/62-carrossel-com-foco.html`): Distance to the centre becomes blur, size and opacity. The strip of cards has real scroll-snap, so fingers, mouse wheel and arrow keys work with no extra code.

## Similar

- [Correnteza](automacao-correnteza.md): ai automation. Moving light in the background, a sentence that lights up and services orbiting a single flow.
- [Verniz](esmalteria-verniz.md): nail bar. A fan of colors that opens in your hand and one bottle for each mood.
- [Eclipse](observatorio-eclipse.md): astronomical observatory. The cursor is the moon: wherever it passes, day becomes night.
- [Bolota](petshop-bolota.md): pet shop. The ball drops, squashes the brand name and the shop appears right after.

Paths from the catalog root: https://studio.enriquefernandes.com/
