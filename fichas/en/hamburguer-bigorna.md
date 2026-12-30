# Bigorna

Burger house. Page, made-up brand for design study.

The burger drops, crushes the name and the screen bursts into color.

- Live page: https://studio.enriquefernandes.com/modelos/en/hamburguer-bigorna.html
- Code: `modelos/en/hamburguer-bigorna.html`
- Português: `fichas/hamburguer-bigorna.md`

## Colors

- background: `#14100e`
- text: `#fff2dc`
- brand: `#e8321f`
- accent: `#ffc22e`
- surface: `#26211d`

## Type

Headings: Archivo weight 900, body: DM Sans, corners of 0px.

## Sections, in order

1. **Object that crushes the name.** The product drops, squashes the name, and color bursts from the hit. Effect: 51 Object that drops and squashes the name.
2. **Text that lights up.** The sentence lights up letter by letter, with small images inside it. Effect: 01 Text that lights up.
3. **Menu with tabs.** Large tabs change the list of items and the drawing. "On the grill"
4. **Opening strips.** Narrow panels where one opens and the others step back. "Who is at the grill" Effect: 30 Photo strip that opens.
5. **Printing receipt.** A receipt leaves the printer line by line. "A bill that fits your pocket" Effect: 65 Tear-off coupon.
6. **Giant name at the end.** The name closes the page edge to edge. "Open until the meat runs out" Effect: 16 Footer with the giant name.

## Effects

- **01 Text that lights up** (`efeitos/en/01-texto-acende.html`): Each letter goes from 16% to 100% opacity in a short stretch of the scroll; around 14 letters are in transition at once.
- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **51 Object that drops and squashes the name** (`efeitos/en/51-objeto-esmaga-nome.html`): The object falls with simple gravity. On impact the letters go to 55% of their height and spring back from the baseline, and the screen shakes 8 px. The same spring drives both.
- **65 Tear-off coupon** (`efeitos/en/65-cupom-que-destaca.html`): The stub turns around the last hole of the perforation while pulled. Past 90 px it comes loose and falls; before that, it returns. The perforated edge is a mask of circles. Enter also tears it.

## Similar

- [Orvalho](cha-orvalho.md): iced tea. The can drops on the name and the ingredients orbit around it.
- [Carga](academia-carga.md): gym. A weight drops, shakes the name, and the ruler works out your plates.
- [Lenha](pizzaria-lenha.md): pizzeria. The pizza turns in the center, changes flavor and ends as a receipt.
- [Cunho](cripto-cunho.md): digital coin wallet. The coin drops on the name, squashes the letters and then opens into layers.

Paths from the catalog root: https://studio.enriquefernandes.com/
