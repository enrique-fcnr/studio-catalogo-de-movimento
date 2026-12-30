# Vigia

Lançamento imobiliário. Página, marca inventada para estudo de design.

Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.

- Página viva: https://studio.enriquefernandes.com/modelos/predio-vigia.html
- Código: `modelos/predio-vigia.html`
- English: `fichas/en/predio-vigia.md`

## Cores

- fundo: `#0b1230`
- texto: `#f3efe4`
- marca: `#ffb84d`
- detalhe: `#5a7dff`
- superfície: `#1c233e`

## Letra

Títulos: Archivo estreita, peso 620, corpo: DM Sans, cantos de 2px.

## Seções, em ordem

1. **Carregamento que vira abertura.** A contagem de 0 a 100 abre a cena e já entrega o título. "Vinte e um andares de janela acesa" Efeito: 52 Carregamento que vira abertura.
2. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Escolha pela vista" Efeito: 63 Ficha em volta do objeto.
3. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Três plantas, uma parede móvel" Efeito: 30 Faixa de fotos que abre.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "De dia e de noite" Efeito: 15 Feixe que transforma.
5. **Rota no mapa.** O trajeto se desenha e acende cada parada. "A pé, a partir da portaria" Efeito: 10 Linha que se desenha e guia.
6. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Simule a entrada" Efeito: 29 Régua com embalo.
7. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Suba até o decorado" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **52 Carregamento que vira abertura** (`efeitos/52-carregamento-vira-abertura.html`): O contador segue as imagens de verdade (Promise por imagem) e nunca fica mais de 2,5 s na tela. No fim, a barra cresce em altura e vira a própria foto de abertura; o número sai e o título entra.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Poeira](carro-poeira.md): lançamento de utilitário. O jipe troca de cor na frente do nome e você escolhe o que vai no teto.
- [Polido](detalhamento-polido.md): estética automotiva. Um pano de luz passa sobre a lataria e o risco some.
- [Giro](oficina-giro.md): oficina mecânica. A porta da oficina sobe como persiana e o conta-giros explica cada aviso do painel.
- [Quilate](banco-quilate.md): banco digital. O nome vira metal líquido e o reflexo corre com o cursor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
