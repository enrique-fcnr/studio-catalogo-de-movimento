# Recado

Ai customer service. Page, made-up brand for design study.

The phone answers live, and each tab shows a kind of conversation.

- Live page: https://studio.enriquefernandes.com/modelos/en/atendimento-recado.html
- Code: `modelos/en/atendimento-recado.html`
- Português: `fichas/atendimento-recado.md`

## Colors

- background: `#0c0f0b`
- text: `#eef5e8`
- brand: `#b6f23c`
- accent: `#3ddc97`
- surface: `#1d201c`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 22px.

## Sections, in order

1. **Living light with grain.** Slow patches of light with grain, and a title coming out of blur. "Nobody is left on read" Effect: 39 Living light with grain, 17 Text that comes out of blur.
2. **Phone with tabs.** A phone shows the screen of each feature. "Three shifts, one conversation" Effect: 33 Product interface at work, 09 Pinned scene with steps.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "Set up in an afternoon" Effect: 09 Pinned scene with steps.
4. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
5. **Rolling numbers.** Big numbers that count up when they appear. "Sample numbers" Effect: 21 Rolling numbers.
6. **Plans.** Prices side by side, with a monthly and yearly switch. "Pay per conversation"
7. **Name in dots.** The name in print dots that move away from the cursor. "Leave a message" Effect: 37 Name in halftone dots.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **39 Living light with grain** (`efeitos/en/39-luz-com-grao.html`): A single-pass shader: noise bent by noise, three colors and grain on top, which prevents gradient banding. The cursor pulls the light. Runs at half resolution.

## Similar

- [Saldo](contabilidade-saldo.md): accounting. Numbers roll on a night-blue screen and the panel shows the month closed.
- [Correnteza](automacao-correnteza.md): ai automation. Moving light in the background, a sentence that lights up and services orbiting a single flow.
- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.
- [Cunho](cripto-cunho.md): digital coin wallet. The coin drops on the name, squashes the letters and then opens into layers.

Paths from the catalog root: https://studio.enriquefernandes.com/
