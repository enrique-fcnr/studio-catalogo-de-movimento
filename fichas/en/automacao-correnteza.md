# Correnteza

Ai automation. Page, made-up brand for design study.

Moving light in the background, a sentence that lights up and services orbiting a single flow.

- Live page: https://studio.enriquefernandes.com/modelos/en/automacao-correnteza.html
- Code: `modelos/en/automacao-correnteza.html`
- Português: `fichas/automacao-correnteza.md`

## Colors

- background: `#04141c`
- text: `#e2f4f6`
- brand: `#19d3d0`
- accent: `#ff8c5a`
- surface: `#15252c`

## Type

Headings: DM Sans 650, body: DM Sans, corners of 20px.

## Sections, in order

1. **Living light with grain.** Slow patches of light with grain, and a title coming out of blur. "Let it flow" Effect: 39 Living light with grain, 17 Text that comes out of blur.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "From spring to mouth" Effect: 09 Pinned scene with steps.
4. **Items in orbit.** Items turn in two rings around the main one. "Connects to what you already use" Effect: 60 Items in orbit.
5. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How many repeated tasks a week?" Effect: 29 Ruler with momentum.
6. **Opening questions.** One answer at a time. "What if it gets stuck?"
7. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Release the first task" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **39 Living light with grain** (`efeitos/en/39-luz-com-grao.html`): A single-pass shader: noise bent by noise, three colors and grain on top, which prevents gradient banding. The cursor pulls the light. Runs at half resolution.
- **60 Items in orbit** (`efeitos/en/60-orbita-de-itens.html`): Items travel on tilted ellipses. The sine of the angle decides size, brightness and z-index, which gives the feeling of passing behind. Under the cursor the orbit slows until it almost stops.

## Similar

- [Âmbar](perfume-ambar.md): niche perfumery. Warm moving light in the background and the scent notes orbiting the bottle.
- [Orvalho](cha-orvalho.md): iced tea. The can drops on the name and the ingredients orbit around it.
- [Recado](atendimento-recado.md): ai customer service. The phone answers live, and each tab shows a kind of conversation.
- [Verniz](esmalteria-verniz.md): nail bar. A fan of colors that opens in your hand and one bottle for each mood.

Paths from the catalog root: https://studio.enriquefernandes.com/
