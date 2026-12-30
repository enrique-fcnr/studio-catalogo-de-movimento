# Verniz

Nail bar. Page, made-up brand for design study.

A fan of colors that opens in your hand and one bottle for each mood.

- Live page: https://studio.enriquefernandes.com/modelos/en/esmalteria-verniz.html
- Code: `modelos/en/esmalteria-verniz.html`
- Português: `fichas/esmalteria-verniz.md`

## Colors

- background: `#fff7f3`
- text: `#2c1020`
- brand: `#e4315f`
- accent: `#ffb8a1`
- surface: `#efe6e3`

## Type

Headings: EB Garamond regular, body: DM Sans, corners of 30px.

## Sections, in order

1. **Wheel of cards.** Cards turn around the title as you scroll. "What color is today?" Effect: 50 Wheel of cards.
2. **Fan of cards.** Cards open like a hand of cards and the chosen one rises. "Market collection" Effect: 31 Fanned cards.
3. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
4. **Menu with tabs.** Large tabs change the list of items and the drawing. "Menu"
5. **Items in orbit.** Items turn in two rings around the main one. "Everything we use on you" Effect: 60 Items in orbit.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Sit down. We will find the color" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **31 Fanned cards** (`efeitos/en/31-leque.html`): The cards turn around a point far below the screen. The one under the cursor rises and its neighbors make room according to distance.
- **50 Wheel of cards** (`efeitos/en/50-roda-de-cartoes.html`): The cards are attached to a wheel whose centre sits below the screen. Scrolling turns the wheel in steps that settle: the turn is continuous but goes through a curve that brakes at each card.
- **60 Items in orbit** (`efeitos/en/60-orbita-de-itens.html`): Items travel on tilted ellipses. The sine of the angle decides size, brightness and z-index, which gives the feeling of passing behind. Under the cursor the orbit slows until it almost stops.

## Similar

- [Eclipse](observatorio-eclipse.md): astronomical observatory. The cursor is the moon: wherever it passes, day becomes night.
- [Orvalho](cha-orvalho.md): iced tea. The can drops on the name and the ingredients orbit around it.
- [Correnteza](automacao-correnteza.md): ai automation. Moving light in the background, a sentence that lights up and services orbiting a single flow.
- [Vitral](portfolio-vitral.md): web designer portfolio. Pages around the title like pieces of stained glass, turning as you scroll.

Paths from the catalog root: https://studio.enriquefernandes.com/
