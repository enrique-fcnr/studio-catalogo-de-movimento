# Carimbo

Billing and invoices. Page, made-up brand for design study.

The bill prints out as the page goes down and ends with the total paid.

- Live page: https://studio.enriquefernandes.com/modelos/en/boletos-carimbo.html
- Code: `modelos/en/boletos-carimbo.html`
- Português: `fichas/boletos-carimbo.md`

## Colors

- background: `#fffdf6`
- text: `#1b1d2a`
- brand: `#2447ff`
- accent: `#ff5a4a`
- surface: `#f1eee2`

## Type

Headings: Host Grotesk 500, body: Host Grotesk, corners of 6px.

## Sections, in order

1. **Split poster.** Text on one side, image on the other, three short facts. "Issue, charge and forget"
2. **Printing receipt.** A receipt leaves the printer line by line. "Watch it print" Effect: 65 Tear-off coupon.
3. **Pinned scene with steps.** The image stays put and changes with the active step. "Three taps" Effect: 09 Pinned scene with steps.
4. **Rolling numbers.** Big numbers that count up when they appear. "A sample month" Effect: 21 Rolling numbers.
5. **Plans.** Prices side by side, with a monthly and yearly switch. "Per invoice, not per promise"
6. **Name in dots.** The name in print dots that move away from the cursor. "Next invoice in 14 seconds" Effect: 37 Name in halftone dots.

## Effects

- **09 Pinned scene with steps** (`efeitos/en/09-cena-presa.html`): The section stays pinned. Progress is divided by the number of steps; the new photo rises over the old one with clip-path and the bar below fills up.
- **21 Rolling numbers** (`efeitos/en/21-odometro.html`): Each digit is a column from 0 to 9 that slides. The ones on the right take a little longer to stop, about 1 s in total.
- **37 Name in halftone dots** (`efeitos/en/37-reticula.html`): The name is read on a grid; each cell becomes a dot sized by the ink there. Near the cursor the dots open and warm up in color; a click releases a wave.
- **65 Tear-off coupon** (`efeitos/en/65-cupom-que-destaca.html`): The stub turns around the last hole of the perforation while pulled. Past 90 px it comes loose and falls; before that, it returns. The perforated edge is a mask of circles. Enter also tears it.

## Similar

- [Prosa](ia-prosa.md): artificial intelligence platform. A landscape made of dots and a request box that types itself.
- [Alcance](provedor-alcance.md): internet provider. Dots become an antenna, a house and a plant: internet that arrives where other cables stop.
- [Alarde](agencia-alarde.md): marketing agency. Huge type, red, and a tunnel of posters coming at you.
- [Recado](atendimento-recado.md): ai customer service. The phone answers live, and each tab shows a kind of conversation.

Paths from the catalog root: https://studio.enriquefernandes.com/
