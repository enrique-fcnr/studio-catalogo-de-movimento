# Carga

Gym. Page, made-up brand for design study.

A weight drops, shakes the name, and the ruler works out your plates.

- Live page: https://studio.enriquefernandes.com/modelos/en/academia-carga.html
- Code: `modelos/en/academia-carga.html`
- Português: `fichas/academia-carga.md`

## Colors

- background: `#0f1010`
- text: `#f3f5ea`
- brand: `#dcff3c`
- accent: `#ff5a36`
- surface: `#202120`

## Type

Headings: Archivo condensed, weight 900, uppercase, body: DM Sans, corners of 0px.

## Sections, in order

1. **Object that crushes the name.** The product drops, squashes the name, and color bursts from the hit. Effect: 51 Object that drops and squashes the name.
2. **Ruler with momentum.** Dragging the ruler changes the value and redoes the math. "How much do you lift?" Effect: 29 Ruler with momentum.
3. **Opening strips.** Narrow panels where one opens and the others step back. "Four rooms" Effect: 30 Photo strip that opens.
4. **Menu with tabs.** Large tabs change the list of items and the drawing. "What time are you coming?"
5. **Plans.** Prices side by side, with a monthly and yearly switch. "No lock-in"
6. **Questions as a chat.** Questions become a chat with typed answers. "Being shy is normal" Effect: 59 Questions as a chat.
7. **Giant name at the end.** The name closes the page edge to edge. "One more rep" Effect: 16 Footer with the giant name.

## Effects

- **16 Footer with the giant name** (`efeitos/en/16-rodape-gigante.html`): The footer is pinned under the page and shows up when the last section rises. The name is measured and fitted to 100% of the width; the letters rise from behind a cut.
- **29 Ruler with momentum** (`efeitos/en/29-regua.html`): The ruler runs under a still needle. When released, it keeps its momentum and snaps to the nearest mark. The real field is a hidden range, so keyboard and screen readers work.
- **30 Photo strip that opens** (`efeitos/en/30-faixa-de-fotos.html`): flex-grow with a transition: the chosen one grows, the others become slivers. The text comes in 0.15 s later. Works with cursor, touch and keyboard.
- **51 Object that drops and squashes the name** (`efeitos/en/51-objeto-esmaga-nome.html`): The object falls with simple gravity. On impact the letters go to 55% of their height and spring back from the baseline, and the screen shakes 8 px. The same spring drives both.
- **59 Questions as a chat** (`efeitos/en/59-perguntas-em-conversa.html`): The question you tap leaves the list and becomes a bubble; three dots wait according to the length of the answer, 1.1 s at most. The list below shows only what is left to ask. The history is aria-live, so screen readers follow it.

## Similar

- [Parafuso](conserto-parafuso.md): phone repair. The phone comes apart on screen, screw by screw, and returns whole.
- [Bigorna](hamburguer-bigorna.md): burger house. The burger drops, crushes the name and the screen bursts into color.
- [Orvalho](cha-orvalho.md): iced tea. The can drops on the name and the ingredients orbit around it.
- [Vigia](predio-vigia.md): real estate launch. A tower at night: each floor is a strip of light that opens into an apartment.

Paths from the catalog root: https://studio.enriquefernandes.com/
