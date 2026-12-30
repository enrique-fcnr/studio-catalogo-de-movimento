# Dobra

Design studio. Page, made-up brand for design study.

A stepped title with images inside the words. The work shows up before the explanation.

- Live page: https://studio.enriquefernandes.com/modelos/en/estudio-dobra.html
- Code: `modelos/en/estudio-dobra.html`
- Português: `fichas/estudio-dobra.md`

## Colors

- background: `#f4f3ef`
- text: `#15151a`
- brand: `#2b43ff`
- accent: `#ff7a5c`
- surface: `#e3e2df`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 12px.

## Sections, in order

1. **Images inside the title.** The title fills the screen in steps, with images growing between words. Effect: 54 Image inside the title.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
3. **Big list with image.** Huge names; the image follows the cursor. "Work" Effect: 23 Big list with a photo on the cursor.
4. **Pinned scene with steps.** The image stays put and changes with the active step. "Four weeks, no mystery" Effect: 09 Pinned scene with steps.
5. **Circle that swallows the screen.** A circle rises and changes the page color and line. "Beauty is a consequence" Effect: 64 Circle that swallows the page.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "Got a project stuck in a drawer?" Effect: 43 Pieces that fall and pile up.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **54 Image inside the title** (`efeitos/en/54-imagem-no-titulo.html`): The image lives in a span with its height in em, so it follows the letter on any screen. Scrolling opens the width of each one, one after another, and neighbouring words make room by themselves.
- **64 Circle that swallows the page** (`efeitos/en/64-circulo-que-engole.html`): The second scene sits on top, cut by clip-path: circle(). The final radius is the distance to the farthest corner, worked out from the screen size, so it always covers everything. The circle is born from a dot that already existed in the first scene.

## Similar

- [Feira](estudio-feira.md): creative studio. A tunnel of labels opens the page and you build your package like picking fruit.
- [Burburinho](marketing-burburinho.md): content marketing. Images slip into the sentence and a wheel of words never stops talking.
- [Rubrica](advocacia-rubrica.md): business law. Black, white, and red only where the contract was corrected.
- [Grão](estudio-ia-grao.md): ai image studio. The landscape is printed in dots and a typed line becomes three images.

Paths from the catalog root: https://studio.enriquefernandes.com/
