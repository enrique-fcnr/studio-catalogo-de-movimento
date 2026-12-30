# Rumo

Travel agency. Page, made-up brand for design study.

The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.

- Live page: https://studio.enriquefernandes.com/modelos/en/viagem-rumo.html
- Code: `modelos/en/viagem-rumo.html`
- Português: `fichas/viagem-rumo.md`

## Colors

- background: `#10222b`
- text: `#f7ecd9`
- brand: `#ff8a4c`
- accent: `#7fd1c7`
- surface: `#213138`

## Type

Headings: Archivo wide, weight 800, body: DM Sans, corners of 22px.

## Sections, in order

1. **Growing window.** A cut-out shape shows a piece of the scene and grows until it fills the screen. "From your seat to the island" Effect: 03 Window that grows to full screen.
2. **Stacking cards.** Each card covers the previous one, which steps back a little. "Four places to go slowly" Effect: 06 Stacking cards.
3. **Word belt.** Strips of text run and lean with the scroll. Effect: 35 Marquees that feel the scroll.
4. **Dot globe.** A draggable spinning globe with curved routes. "31 routes leaving from here" Effect: 42 Dot globe.
5. **Route on the map.** The path draws itself and lights each stop. "Seven days on Lighthouse Island" Effect: 10 Line that draws itself and guides.
6. **Contact request.** Short form, sent by button or by dragging. "Tell us when and how many" Effect: 27 Button that narrates the submission, 28 Drag to confirm.
7. **Giant name at the end.** The name closes the page edge to edge. Effect: 16 Footer with the giant name.

## Effects

- **03 Window that grows to full screen** (`efeitos/en/03-mascara-que-cresce.html`): A rounded clip-path goes from small to zero margin while both halves of the title move apart and the image pulls back from 1.25 to 1.
- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **27 Button that narrates the submission** (`efeitos/en/27-botao-que-conta.html`): Four states in the same button: ready, waiting, success and error. The width changes by real measurement. Confetti only on success; on error it shakes and asks again.
- **28 Drag to confirm** (`efeitos/en/28-arraste-para-confirmar.html`): The handle stretches and eats the label. Released before 85%, it springs back; past that, it snaps to the end and confirms. Enter and arrow keys do the same.
- **35 Marquees that feel the scroll** (`efeitos/en/35-esteiras.html`): Two bands move on their own in opposite directions. Scroll speed accelerates, reverses and tilts them a little. They stop under the cursor and for those who ask for less motion.
- **42 Dot globe** (`efeitos/en/42-globo-de-pontos.html`): About 5 thousand dots on a sphere, with continents approximated by ellipses. Dots at the back fade, routes are arcs leaving the surface. Drag to spin, with momentum.

## Similar

- [Estalo](software-estalo.md): software development. Particles gather into a system, a rocket and a handshake.
- [Doca](cargas-doca.md): freight transport. Truck, road and box slip into the headline, and the route draws itself to the delivery.
- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.
- [Giz](escola-giz.md): school. Blackboard, chalk colors and notebooks that stack.

Paths from the catalog root: https://studio.enriquefernandes.com/
