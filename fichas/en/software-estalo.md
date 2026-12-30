# Estalo

Software development. Page, made-up brand for design study.

Particles gather into a system, a rocket and a handshake.

- Live page: https://studio.enriquefernandes.com/modelos/en/software-estalo.html
- Code: `modelos/en/software-estalo.html`
- Português: `fichas/software-estalo.md`

## Colors

- background: `#eef0ff`
- text: `#12122b`
- brand: `#5b3df5`
- accent: `#ff8a3d`
- surface: `#dedfef`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 14px.

## Sections, in order

1. **Dots that become shapes.** Thousands of dots build an object and, on scroll, turn into the next one. Effect: 36 Particles that become shapes.
2. **Stacking cards.** Each card covers the previous one, which steps back a little. "What we ship" Effect: 06 Stacking cards.
3. **A day by the hour.** Each hour changes the screen color, the scene and the clock. "A shipping day" Effect: 57 A day by the hour.
4. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. "Good code is code the next person understands without calling you." Effect: 01 Text that lights up.
5. **Who already uses it.** A simple line of names. "Invented brands that shook hands"
6. **Contact request.** Short form, sent by button or by dragging. "Tell us the crooked idea" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **36 Particles that become shapes** (`efeitos/en/36-particulas.html`): The dots come from reading the pixels of each shape. The scroll blends the current shape with the next, with a detour midway, and the cursor pushes them.
- **57 A day by the hour** (`efeitos/en/57-um-dia-em-horarios.html`): Scrolling is the clock. The sky blends four colours by time, the sun and the moon ride opposite sides of the same circle and the text is that of the nearest hour.

## Similar

- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.
- [Veredito](advogado-veredito.md): trial law. Blank sheets and one word at a time, as in a trial.
- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.
- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.

Paths from the catalog root: https://studio.enriquefernandes.com/
