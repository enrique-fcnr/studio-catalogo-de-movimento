# Subida

Career platform. Page, made-up brand for design study.

The mountain sits behind the title and the trail draws itself week by week.

- Live page: https://studio.enriquefernandes.com/modelos/en/carreira-subida.html
- Code: `modelos/en/carreira-subida.html`
- Português: `fichas/carreira-subida.md`

## Colors

- background: `#fff8ec`
- text: `#1b2440`
- brand: `#ff6b35`
- accent: `#3fa796`
- surface: `#eee8df`

## Type

Headings: Archivo narrow, weight 620, body: DM Sans, corners of 24px.

## Sections, in order

1. **Layered landscape.** Title between sky and hill; each layer moves at its own speed and the panel rises from behind. "The next job is a bit higher" Effect: 12 Panel that rises from behind the hill.
2. **Route on the map.** The path draws itself and lights each stop. "Eight weeks" Effect: 10 Line that draws itself and guides.
3. **Phone with tabs.** A phone shows the screen of each feature. "In your pocket" Effect: 33 Product interface at work, 09 Pinned scene with steps.
4. **Rolling numbers.** Big numbers that count up when they appear. "From a sample class" Effect: 21 Rolling numbers.
5. **Name that swaps the portrait.** Hovering a name swaps the portrait with a cut. "Who already climbed" Effect: 23 Big list with a photo on the cursor.
6. **Landscape at the end.** The name closes the page over a scene, with the call in the sky. "Look back and see how far" Effect: 12 Panel that rises from behind the hill, 16 Footer with the giant name.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **10 Line that draws itself and guides** (`efeitos/en/10-linha-que-desenha.html`): stroke-dashoffset follows the scroll, with a dot at the tip found by getPointAtLength. The cards wake up when the dot passes.
- **12 Panel that rises from behind the hill** (`efeitos/en/12-painel-atras-do-morro.html`): Four layers at different speeds. The panel sits between the back hill and the front one and rises faster than both.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **23 Big list with a photo on the cursor** (`efeitos/en/23-lista-com-foto.html`): The row under the cursor fills with color and the previous ones drain slowly, leaving a trail of bands. The photo follows the cursor with a delay and turns with its speed.
- **33 Product interface at work** (`efeitos/en/33-interface-viva.html`): Pieces of screen built in HTML, each with a short 4 to 6 s loop. They only run when in view. No screenshots.

## Similar

- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.
- [Engrena](plataforma-engrena.md): ai platform for companies. A request field types itself and the finished dashboard appears right below.
- [Portaria](condominio-portaria.md): residents app. The phone stays still in the center and each tab lights up one building feature.
- [Restinga](lancamento-restinga.md): beachfront launch. The camera goes from the sea to the bedroom with no cuts, and the plan list shows each picture at the cursor.

Paths from the catalog root: https://studio.enriquefernandes.com/
