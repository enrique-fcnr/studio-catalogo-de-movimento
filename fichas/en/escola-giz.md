# Giz

School. Page, made-up brand for design study.

Blackboard, chalk colors and notebooks that stack.

- Live page: https://studio.enriquefernandes.com/modelos/en/escola-giz.html
- Code: `modelos/en/escola-giz.html`
- Português: `fichas/escola-giz.md`

## Colors

- background: `#1f2a26`
- text: `#f6f3e6`
- brand: `#ffd84d`
- accent: `#ff7f6b`
- surface: `#2f3934`

## Type

Headings: DM Sans 900, body: DM Sans, corners of 14px.

## Sections, in order

1. **Stickers that run away.** Cut-out stickers float and move away from the cursor. "Here we ask more than we answer" Effect: 48 Stickers that dodge the cursor.
2. **Word drum.** Words roll on a cylinder next to a fixed phrase. "Today we study" Effect: 61 Drum of images.
3. **Stacking cards.** Each card covers the previous one, which steps back a little. "Three notebooks" Effect: 06 Stacking cards.
4. **Photos to drag.** Loose photos on a table that slide with momentum. "This week’s board" Effect: 56 Loose photos to drag.
5. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "A school day" Effect: 57 A day by the hour.
6. **Contact request.** Short form, sent by button or by dragging. "Come on an ordinary day" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **48 Stickers that dodge the cursor** (`efeitos/en/48-adesivos-que-fogem.html`): Each sticker keeps its home position and is pushed away from the cursor, with force that drops with distance; a spring brings it back. The white edge is a repeated drop-shadow, so it works with any drawing on a transparent background.
- **56 Loose photos to drag** (`efeitos/en/56-fotos-soltas.html`): Each photo comes to the front when picked up, straightens while held and tilts again when dropped. Positions are percentages of the table, so they survive a change in screen size.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.
- **61 Drum of images** (`efeitos/en/61-tambor-de-imagens.html`): Twelve panels in CSS 3D, each turned 30 degrees and pushed away from the axis. Scrolling does two things: tilts the drum from 80 to 0 degrees and spins it. The backs use the same image, darkened.

## Similar

- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.
- [Estalo](software-estalo.md): software development. Particles gather into a system, a rocket and a handshake.
- [Decalque](tatuagem-decalque.md): color tattoo. Stickers run from the cursor at the top, then become photos to drag into your own sheet.
- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.

Paths from the catalog root: https://studio.enriquefernandes.com/
