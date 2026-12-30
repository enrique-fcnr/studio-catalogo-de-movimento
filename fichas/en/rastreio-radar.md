# Radar

Vehicle tracking. Page, made-up brand for design study.

A dot of light runs across the map and the page follows the truck to its destination.

- Live page: https://studio.enriquefernandes.com/modelos/en/rastreio-radar.html
- Code: `modelos/en/rastreio-radar.html`
- Português: `fichas/rastreio-radar.md`

## Colors

- background: `#0a0f1a`
- text: `#e4ecf7`
- brand: `#2de2a6`
- accent: `#ff4d6d`
- surface: `#1a202b`

## Type

Headings: Host Grotesk 500, body: Host Grotesk, corners of 8px.

## Sections, in order

1. **Dot globe.** A draggable spinning globe with curved routes. "Where is it right now?" Effect: 42 Dot globe.
2. **Route on the map.** The path draws itself and lights each stop. "A delivery, minute by minute" Effect: 10 Line that draws itself and guides.
3. **Block mosaic.** Blocks of different sizes with a screen, object or scene. "On the fleet manager’s desk" Effect: 33 Product interface at work.
4. **Rolling numbers.** Big numbers that count up when they appear. "In a test fleet" Effect: 21 Rolling numbers.
5. **Plans.** Prices side by side, with a monthly and yearly switch. "Per vehicle"
6. **Name in dots.** The name in print dots that move away from the cursor. "Sleep. We watch" Effect: 37 Name in halftone dots.

## Effects

- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **42 Dot globe** (`efeitos/en/42-globo-de-pontos.html`): About 5 thousand dots on a sphere, with continents approximated by ellipses. Dots at the back fade, routes are arcs leaving the surface. Drag to spin, with momentum.

## Similar

- [Rumo](viagem-rumo.md): travel agency. The airplane window grows until it becomes the destination. Then a globe with routes and the itinerary in hand.
- [Recado](atendimento-recado.md): ai customer service. The phone answers live, and each tab shows a kind of conversation.
- [Saldo](contabilidade-saldo.md): accounting. Numbers roll on a night-blue screen and the panel shows the month closed.
- [Cunho](cripto-cunho.md): digital coin wallet. The coin drops on the name, squashes the letters and then opens into layers.

Paths from the catalog root: https://studio.enriquefernandes.com/
