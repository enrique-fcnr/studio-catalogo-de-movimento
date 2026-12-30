# Quilate

Banco digital. Página, marca inventada para estudo de design.

O nome vira metal líquido e o reflexo corre com o cursor.

- Página viva: https://studio.enriquefernandes.com/modelos/banco-quilate.html
- Código: `modelos/banco-quilate.html`
- English: `fichas/en/banco-quilate.md`

## Cores

- fundo: `#15171b`
- texto: `#eceef1`
- marca: `#c8cdd6`
- detalhe: `#d6b26a`
- superfície: `#25272b`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 16px.

## Seções, em ordem

1. **Palavra em cromo.** O nome parece metal e o reflexo corre com o cursor. Efeito: 40 Palavra em cromo líquido.
2. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Dezoito gramas" Efeito: 63 Ficha em volta do objeto.
3. **Celular com abas.** Um celular mostra a tela de cada recurso. "Tudo num lugar que cabe na mão" Efeito: 33 Interface do produto funcionando, 09 Cena presa com etapas.
4. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quanto rende parado?" Efeito: 29 Régua com embalo.
5. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "A taxa antes e depois" Efeito: 15 Feixe que transforma.
6. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Duas contas"
7. **Nome em pontos.** O nome em pontos de impressão, que se afastam do cursor. "Abra em seis minutos" Efeito: 37 Nome em pontos de impressão.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **37 Nome em pontos de impressão** (`efeitos/37-reticula.html`): O nome é lido numa grade; cada célula vira um ponto com o tamanho da tinta ali. Perto do cursor os pontos abrem e esquentam de cor; o clique solta uma onda.
- **40 Palavra em cromo líquido** (`efeitos/40-cromo-liquido.html`): O nome vira textura desfocada, que faz o papel de relevo. O shader lê a inclinação, reflete faixas claras e escuras que escorrem e separa um pouco o vermelho e o azul nas bordas.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Giro](oficina-giro.md): oficina mecânica. A porta da oficina sobe como persiana e o conta-giros explica cada aviso do painel.
- [Polido](detalhamento-polido.md): estética automotiva. Um pano de luz passa sobre a lataria e o risco some.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Grão](estudio-ia-grao.md): estúdio de imagem com ia. A paisagem é impressa em pontos e um texto digitado vira três imagens.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
