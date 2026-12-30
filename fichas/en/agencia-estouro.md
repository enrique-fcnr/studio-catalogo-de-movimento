# Estouro

Events agency. Page, made-up brand for design study.

A count to one hundred opens the stage, and party stickers run from the cursor.

- Live page: https://studio.enriquefernandes.com/modelos/en/agencia-estouro.html
- Code: `modelos/en/agencia-estouro.html`
- Português: `fichas/agencia-estouro.md`

## Colors

- background: `#ffef3d`
- text: `#17120a`
- brand: `#ff3b7f`
- accent: `#2b59ff`
- surface: `#eede39`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 0px.

## Sections, in order

1. **Loader that becomes the opening.** The count from 0 to 100 opens the scene and hands over the title. "Now!" Effect: 52 Loader that becomes the opening.
2. **Stickers that run away.** Cut-out stickers float and move away from the cursor. "Too many people? Great" Effect: 48 Stickers that dodge the cursor.
3. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "Party day" Effect: 57 A day by the hour.
4. **Focus carousel.** The middle card is sharp and its neighbors are blurred. "Already burst" Effect: 62 Carousel with focus.
5. **Rolling numbers.** Big numbers that count up when they appear. Effect: 21 Rolling numbers.
6. **Falling pieces.** Objects fall, bounce and can be thrown. "And we clean up" Effect: 43 Pieces that fall and pile up.

## Effects

- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **48 Stickers that dodge the cursor** (`efeitos/en/48-adesivos-que-fogem.html`): Each sticker keeps its home position and is pushed away from the cursor, with force that drops with distance; a spring brings it back. The white edge is a repeated drop-shadow, so it works with any drawing on a transparent background.
- **52 Loader that becomes the opening** (`efeitos/en/52-carregamento-vira-abertura.html`): The counter follows the real images (one Promise per image) and never stays more than 2.5 s on screen. At the end the bar grows in height and becomes the opening photo itself; the number leaves and the title comes in.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.
- **62 Carousel with focus** (`efeitos/en/62-carrossel-com-foco.html`): Distance to the centre becomes blur, size and opacity. The strip of cards has real scroll-snap, so fingers, mouse wheel and arrow keys work with no extra code.

## Similar

- [Decalque](tatuagem-decalque.md): color tattoo. Stickers run from the cursor at the top, then become photos to drag into your own sheet.
- [Bolota](petshop-bolota.md): pet shop. The ball drops, squashes the brand name and the shop appears right after.
- [Alarde](agencia-alarde.md): marketing agency. Huge type, red, and a tunnel of posters coming at you.
- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.

Paths from the catalog root: https://studio.enriquefernandes.com/
