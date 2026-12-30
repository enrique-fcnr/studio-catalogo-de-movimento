# Feira

Creative studio. Page, made-up brand for design study.

A tunnel of labels opens the page and you build your package like picking fruit.

- Live page: https://studio.enriquefernandes.com/modelos/en/estudio-feira.html
- Code: `modelos/en/estudio-feira.html`
- Português: `fichas/estudio-feira.md`

## Colors

- background: `#fff6e3`
- text: `#2b1a12`
- brand: `#e4572e`
- accent: `#2e7d4f`
- surface: `#ffe7b8`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 18px.

## Sections, in order

1. **Image tunnel.** Images come from the depth toward the viewer, around the title. "Fresh brands, just in" Effect: 13 Photo tunnel.
2. **Build your own.** Each click puts an item in the box and adds the price. "Fill your bag" Effect: 58 Build your own.
3. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "On the stall this week" Effect: 33 Product interface at work.
4. **Text out of blur.** A short line comes into focus word by word. "A good brand is asked for by name" Effect: 17 Text that comes out of blur.
5. **Name that swaps the portrait.** Hovering a name swaps the portrait with a cut. "The four at the stall" Effect: 23 Big list with a photo on the cursor.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "Take three, pay for three" Effect: 43 Pieces that fall and pile up.

## Effects

- **13 Photo tunnel** (`efeitos/en/13-tunel-de-fotos.html`): The cards have different Z values and the scroll moves the camera. Those that pass the screen go back to the end. The fog comes from opacity by distance.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.

## Similar

- [Dobra](estudio-dobra.md): design studio. A stepped title with images inside the words. The work shows up before the explanation.
- [Focinho](veterinaria-focinho.md): veterinary clinic. The pet looks at the cursor, talks to its owner and the chart looks like a toy.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Caroço](sucos-caroco.md): fresh juices. The bottle changes fruit and the whole screen changes color with it.

Paths from the catalog root: https://studio.enriquefernandes.com/
