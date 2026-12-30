# Mordida

Snack bar. Page, made-up brand for design study.

Food stickers that run from the cursor, torn paper and a combo you build.

- Live page: https://studio.enriquefernandes.com/modelos/en/lanchonete-mordida.html
- Code: `modelos/en/lanchonete-mordida.html`
- Português: `fichas/lanchonete-mordida.md`

## Colors

- background: `#ffd12e`
- text: `#3a120b`
- brand: `#e5342a`
- accent: `#2f9e55`
- surface: `#fff3c4`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 24px.

## Sections, in order

1. **Stickers that run away.** Cut-out stickers float and move away from the cursor. "Hunger has a time. It is now" Effect: 48 Stickers that dodge the cursor.
2. **Torn paper.** A torn paper edge between two colors. Effect: 68 Paper that tears.
3. **Opening strips.** Narrow panels where one opens and the others step back. "Best sellers" Effect: 30 Photo strip that opens.
4. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
5. **Build your own.** Each click puts an item in the box and adds the price. "Build your combo" Effect: 58 Build your own.
6. **Questions as a chat.** Questions become a chat with typed answers. "Questions we get every day" Effect: 59 Questions as a chat.
7. **Falling pieces.** Objects fall, bounce and can be thrown. "Hungry?" Effect: 43 Pieces that fall and pile up.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **43 Pieces that fall and pile up** (`efeitos/en/43-pecas-que-caem.html`): Circle physics written by hand in 40 lines: gravity, collision and friction. Each piece can be grabbed and thrown. It stops when everything settles, to save battery.
- **48 Stickers that dodge the cursor** (`efeitos/en/48-adesivos-que-fogem.html`): Each sticker keeps its home position and is pushed away from the cursor, with force that drops with distance; a spring brings it back. The white edge is a repeated drop-shadow, so it works with any drawing on a transparent background.
- **58 Build your own** (`efeitos/en/58-monte-o-seu.html`): The drawing reads three CSS variables (top, middle and base colour). Each choice changes one variable, the changed piece jumps and the price rolls to the new value. Options are real buttons with aria-pressed.
- **59 Questions as a chat** (`efeitos/en/59-perguntas-em-conversa.html`): The question you tap leaves the list and becomes a bubble; three dots wait according to the length of the answer, 1.1 s at most. The list below shows only what is left to ask. The history is aria-live, so screen readers follow it.
- **68 Paper that tears** (`efeitos/en/68-papel-rasgado.html`): The top sheet is one image cut in two by clip-path with the same uneven line, generated once with a fixed random seed. The halves move apart and rotate; the white edge is a copy of the same line, slightly shifted.

## Similar

- [Cuia](acai-cuia.md): açaí shop. The bowl spins in the middle of the page and takes whatever toppings you choose.
- [Parafuso](conserto-parafuso.md): phone repair. The phone comes apart on screen, screw by screw, and returns whole.
- [Glacê](confeitaria-glace.md): pastry shop. Sweets become stickers that run from the cursor, and the box fills up with each click.
- [Navalha](barbearia-navalha.md): barbershop. The name splits in two, the tool shows up in the cut and torn paper divides the sections.

Paths from the catalog root: https://studio.enriquefernandes.com/
