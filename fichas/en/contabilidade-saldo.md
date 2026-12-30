# Saldo

Accounting. Page, made-up brand for design study.

Numbers roll on a night-blue screen and the panel shows the month closed.

- Live page: https://studio.enriquefernandes.com/modelos/en/contabilidade-saldo.html
- Code: `modelos/en/contabilidade-saldo.html`
- Português: `fichas/contabilidade-saldo.md`

## Colors

- background: `#070b18`
- text: `#e9edff`
- brand: `#3d6bff`
- accent: `#9fe870`
- surface: `#181c29`

## Type

Headings: Archivo thin, weight 280, body: DM Sans, corners of 14px.

## Sections, in order

1. **Living light with grain.** Slow patches of light with grain, and a title coming out of blur. "The right tax, on the right day" Effect: 39 Living light with grain, 17 Text that comes out of blur.
2. **Rolling numbers.** Big numbers that count up when they appear. "What we take care of" Effect: 21 Rolling numbers.
3. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "The month on one screen" Effect: 33 Product interface at work.
4. **Word belt.** Strips of text run and lean with the scroll. Effect: 35 Marquees that feel the scroll.
5. **Pinned scene with steps.** The image stays put and changes with the active step. "Switching is simple" Effect: 09 Pinned scene with steps.
6. **Plans.** Prices side by side, with a monthly and yearly switch. "A fee without fine print"
7. **Name in dots.** The name in print dots that move away from the cursor. "Sleep well on the 20th" Effect: 37 Name in halftone dots.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **35 Marquees that feel the scroll** (`efeitos/en/35-esteiras.html`): Two bands move on their own in opposite directions. Scroll speed accelerates, reverses and tilts them a little. They stop under the cursor and for those who ask for less motion.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **39 Living light with grain** (`efeitos/en/39-luz-com-grao.html`): A single-pass shader: noise bent by noise, three colors and grain on top, which prevents gradient banding. The cursor pulls the light. Runs at half resolution.

## Similar

- [Recado](atendimento-recado.md): ai customer service. The phone answers live, and each tab shows a kind of conversation.
- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.
- [Correnteza](automacao-correnteza.md): ai automation. Moving light in the background, a sentence that lights up and services orbiting a single flow.
- [Quilate](banco-quilate.md): digital bank. The name turns to liquid metal and the reflection follows the cursor.

Paths from the catalog root: https://studio.enriquefernandes.com/
