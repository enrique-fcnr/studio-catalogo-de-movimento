# Navalha

Barbershop. Page, made-up brand for design study.

The name splits in two, the tool shows up in the cut and torn paper divides the sections.

- Live page: https://studio.enriquefernandes.com/modelos/en/barbearia-navalha.html
- Code: `modelos/en/barbearia-navalha.html`
- Português: `fichas/barbearia-navalha.md`

## Colors

- background: `#1a1614`
- text: `#f3e9d8`
- brand: `#c8372d`
- accent: `#3e6b8a`
- surface: `#2a2623`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 0px.

## Sections, in order

1. **Title that splits.** Both halves of the title move apart and the object grows in between. Effect: 49 Title that opens up.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
3. **Torn paper.** A torn paper edge between two colors. Effect: 68 Paper that tears.
4. **Menu with tabs.** Large tabs change the list of items and the drawing. "On the wall"
5. **Same scene behind.** The scene stays still while the texts go by. Effect: 14 Same scene behind everything.
6. **Name that swaps the portrait.** Hovering a name swaps the portrait with a cut. "Pick a chair" Effect: 23 Big list with a photo on the cursor.
7. **The end returns to the start.** The opening object comes back and takes you to the top. "Next" Effect: 69 End that returns to the start.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **14 Same scene behind everything** (`efeitos/en/14-janela-fixa.html`): The background is fixed. Each section is a sheet with a hole: the hole's giant shadow paints the sheet around it. Works on iPhone, unlike background-attachment.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **49 Title that opens up** (`efeitos/en/49-titulo-que-se-abre.html`): The two halves move apart at the same pace as the object grows from 0 to full size, in the space they leave. Details come in only after the sentence is out of the way.
- **68 Paper that tears** (`efeitos/en/68-papel-rasgado.html`): The top sheet is one image cut in two by clip-path with the same uneven line, generated once with a fixed random seed. The halves move apart and rotate; the white edge is a copy of the same line, slightly shifted.
- **69 End that returns to the start** (`efeitos/en/69-fim-volta-ao-comeco.html`): The last scene pulls back until it becomes a card and the first one appears in its place at the same scale, then grows. When it fills the screen, the scroll jumps to the top unnoticed, because both frames are identical.

## Similar

- [Mordida](lanchonete-mordida.md): snack bar. Food stickers that run from the cursor, torn paper and a combo you build.
- [Beca](faculdade-beca.md): college. The word splits and the cap appears in between; at the end, caps rain on the name.
- [Fervura](cafe-fervura.md): coffee house. The blinds go up, the café appears and an old TV shows the house channels.
- [Raiz](implantes-raiz.md): dental implant clinic. The tooth opens into parts and explains the treatment without scaring anyone.

Paths from the catalog root: https://studio.enriquefernandes.com/
