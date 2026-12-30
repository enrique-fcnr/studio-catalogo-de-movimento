# Giro

Oficina mecânica. Página, marca inventada para estudo de design.

A porta da oficina sobe como persiana e o conta-giros explica cada aviso do painel.

- Página viva: https://studio.enriquefernandes.com/modelos/oficina-giro.html
- Código: `modelos/oficina-giro.html`
- English: `fichas/en/oficina-giro.md`

## Cores

- fundo: `#17181b`
- texto: `#f4f1ea`
- marca: `#ff8a00`
- detalhe: `#3aa0ff`
- superfície: `#28282b`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 6px.

## Seções, em ordem

1. **Persiana que abre.** Lâminas de cor se recolhem uma a uma e mostram a cena. "A porta abre às sete" Efeito: 53 Persiana que troca a cena.
2. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "O que o painel está dizendo" Efeito: 63 Ficha em volta do objeto.
3. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Revisão sem mistério" Efeito: 09 Cena presa com etapas.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Antes de lavar o motor" Efeito: 15 Feixe que transforma.
5. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quantos quilômetros ele tem?" Efeito: 29 Régua com embalo.
6. **Perguntas que abrem.** Uma resposta por vez. "Pergunta de balcão"
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Está fazendo barulho?" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **53 Persiana que troca a cena** (`efeitos/53-persiana.html`): Doze lâminas mostram pedaços da imagem nova com background-position. Elas giram no eixo Y com atraso em escada; a imagem de baixo só troca quando a última fecha.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Quilate](banco-quilate.md): banco digital. O nome vira metal líquido e o reflexo corre com o cursor.
- [Polido](detalhamento-polido.md): estética automotiva. Um pano de luz passa sobre a lataria e o risco some.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Farol](carro-farol.md): automóveis de luxo. Tela preta, um farol redondo se abre como íris e revela o carro.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
