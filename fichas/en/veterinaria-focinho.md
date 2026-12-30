# Focinho

Veterinary clinic. Page, made-up brand for design study.

The pet looks at the cursor, talks to its owner and the chart looks like a toy.

- Live page: https://studio.enriquefernandes.com/modelos/en/veterinaria-focinho.html
- Code: `modelos/en/veterinaria-focinho.html`
- Português: `fichas/veterinaria-focinho.md`

## Colors

- background: `#fff3d6`
- text: `#2a1d14`
- brand: `#ff7f50`
- accent: `#3fa7a0`
- surface: `#ffe6b0`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 28px.

## Sections, in order

1. **Watching mascot.** The character follows the cursor and speaks typed lines. "They do not talk. We understand" Effect: 25 Mascot that watches and covers its eyes.
2. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "From sneeze to surgery" Effect: 33 Product interface at work.
3. **Facts around the object.** The object turns slightly in the center with facts tied to it. "Paçoca’s chart" Effect: 63 Facts around the object.
4. **Name that swaps the portrait.** Hovering a name swaps the portrait with a cut. "Who takes care" Effect: 23 Big list with a photo on the cursor.
5. **Questions as a chat.** Questions become a chat with typed answers. "Is it happening now?" Effect: 59 Questions as a chat.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "Biscuits on the way out" Effect: 43 Pieces that fall and pile up.

## Effects

- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **25 Mascot that watches and covers its eyes** (`efeitos/en/25-mascote-no-login.html`): The pupils point to the cursor, or to the text while you type. On the password field the hands go up. On error the body shakes; on success it jumps.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **59 Questions as a chat** (`efeitos/en/59-perguntas-em-conversa.html`): The question you tap leaves the list and becomes a bubble; three dots wait according to the length of the answer, 1.1 s at most. The list below shows only what is left to ask. The history is aria-live, so screen readers follow it.
- **63 Facts around the object** (`efeitos/en/63-ficha-em-volta.html`): The lines are an SVG redrawn from the real position of the text and the dot, so they never miss. Hovering a fact (or the part) lights up the pair and dims the rest.

## Similar

- [Feira](estudio-feira.md): creative studio. A tunnel of labels opens the page and you build your package like picking fruit.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Parafuso](conserto-parafuso.md): phone repair. The phone comes apart on screen, screw by screw, and returns whole.
- [Nino](portfolio-nino.md): character design portfolio. The character follows the cursor, talks to you and changes jobs with each project.

Paths from the catalog root: https://studio.enriquefernandes.com/
