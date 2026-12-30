# Fervura

Coffee house. Page, made-up brand for design study.

The blinds go up, the café appears and an old TV shows the house channels.

- Live page: https://studio.enriquefernandes.com/modelos/en/cafe-fervura.html
- Code: `modelos/en/cafe-fervura.html`
- Português: `fichas/cafe-fervura.md`

## Colors

- background: `#241712`
- text: `#f7e9d7`
- brand: `#e2622e`
- accent: `#d9b48a`
- surface: `#342721`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 8px.

## Sections, in order

1. **Opening blinds.** Colored slats fold away one by one and show the scene. "Water at 94 degrees" Effect: 53 Blinds that change the scene.
2. **Word belt.** Strips of text run and lean with the scroll. Effect: 35 Marquees that feel the scroll.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "Four ways to boil" Effect: 09 Pinned scene with steps.
4. **TV with channels.** The list changes the channel of a drawn TV, with static in between. "House channels" Effect: 55 TV that changes channel.
5. **Name that swaps the portrait.** Hovering a name swaps the portrait with a cut. "Who boils it" Effect: 23 Big list with a photo on the cursor.
6. **The end returns to the start.** The opening object comes back and takes you to the top. "It is ready" Effect: 69 End that returns to the start.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **35 Marquees that feel the scroll** (`efeitos/en/35-esteiras.html`): Two bands move on their own in opposite directions. Scroll speed accelerates, reverses and tilts them a little. They stop under the cursor and for those who ask for less motion.
- **53 Blinds that change the scene** (`efeitos/en/53-persiana.html`): Twelve slats show slices of the new image with background-position. They turn on the Y axis with a staggered delay; the image underneath only changes when the last one closes.
- **55 TV that changes channel** (`efeitos/en/55-televisao.html`): Between channels, 260 ms of static on a small canvas, enlarged without smoothing. The screen lines are a repeated gradient and the glass curve comes from border-radius in percentages.
- **69 End that returns to the start** (`efeitos/en/69-fim-volta-ao-comeco.html`): The last scene pulls back until it becomes a card and the first one appears in its place at the same scale, then grows. When it fills the screen, the scroll jumps to the top unnoticed, because both frames are identical.

## Similar

- [Canal](sites-canal.md): website design. An old TV changes channels and shows a website on each one.
- [Compasso](danca-compasso.md): dance school. Rolling words, a class grid by day and a stage that lights up.
- [Navalha](barbearia-navalha.md): barbershop. The name splits in two, the tool shows up in the cut and torn paper divides the sections.
- [Coado](cafeteria-coado.md): coffee shop. The day goes by in four cups, and each hour paints the screen.

Paths from the catalog root: https://studio.enriquefernandes.com/
