# Vitral

Web designer portfolio. Page, made-up brand for design study.

Pages around the title like pieces of stained glass, turning as you scroll.

- Live page: https://studio.enriquefernandes.com/modelos/en/portfolio-vitral.html
- Code: `modelos/en/portfolio-vitral.html`
- Português: `fichas/portfolio-vitral.md`

## Colors

- background: `#ff6a2b`
- text: `#1a0f0a`
- brand: `#1a0f0a`
- accent: `#ffe3c2`
- surface: `#ff8a55`

## Type

Headings: EB Garamond 700, body: DM Sans, corners of 14px.

## Sections, in order

1. **Wheel of cards.** Cards turn around the title as you scroll. "Sites that let the light through" Effect: 50 Wheel of cards.
2. **Stacking cards.** Each card covers the previous one, which steps back a little. "Cases" Effect: 06 Stacking cards.
3. **Text out of blur.** A short line comes into focus word by word. "First the idea, then the pixel" Effect: 17 Text that comes out of blur.
4. **Guiding line.** A line draws itself and passes through each stop. "From email to live" Effect: 10 Line that draws itself and guides.
5. **Loose grid.** Images of different sizes with space between them. "Pieces"
6. **Giant name at the end.** The name closes the page edge to edge. "One opening a month" Effect: 16 Footer with the giant name.

## Effects

- **06 Stacking cards** (`efeitos/en/06-cartoes-empilham.html`): position: sticky does the job. The script only shrinks the card left behind by 5% and darkens it, leaving a 12 px edge in sight.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **17 Text that comes out of blur** (`efeitos/en/17-texto-do-desfoque.html`): Each letter goes from 12 px of blur in the accent color to sharp in the text color in 0.5 s, 22 ms apart. Around 20 letters in transition at once.
- **50 Wheel of cards** (`efeitos/en/50-roda-de-cartoes.html`): The cards are attached to a wheel whose centre sits below the screen. Scrolling turns the wheel in steps that settle: the turn is continuous but goes through a curve that brakes at each card.

## Similar

- [Ravi](portfolio-ravi.md): developer portfolio. Two cursors build the page in front of you: they select, fill and type.
- [Verniz](esmalteria-verniz.md): nail bar. A fan of colors that opens in your hand and one bottle for each mood.
- [Escuna](nautica-escuna.md): boat trips. The camera crosses different seas and the route draws itself from island to island.
- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.

Paths from the catalog root: https://studio.enriquefernandes.com/
