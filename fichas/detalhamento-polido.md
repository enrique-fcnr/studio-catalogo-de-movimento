# Polido

Estética automotiva. Página, marca inventada para estudo de design.

Um pano de luz passa sobre a lataria e o risco some.

- Página viva: https://studio.enriquefernandes.com/modelos/detalhamento-polido.html
- Código: `modelos/detalhamento-polido.html`
- English: `fichas/en/detalhamento-polido.md`

## Cores

- fundo: `#101418`
- texto: `#eef2f4`
- marca: `#19c3b2`
- detalhe: `#ffb03a`
- superfície: `#212529`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 12px.

## Seções, em ordem

1. **Cursor que revela.** Um círculo segue o cursor e mostra a outra versão da cena e do texto. "Passe o pano" Efeito: 22 Cursor que revela a outra versão.
2. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Seis horas de diferença" Efeito: 15 Feixe que transforma.
3. **Rolagem para o lado.** A rolagem vertical anda na horizontal, com barra de avanço. "Do pneu ao teto" Efeito: 07 Rolagem para o lado.
4. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Antes de devolver, conferimos" Efeito: 63 Ficha em volta do objeto.
5. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Qual o tamanho do carro?" Efeito: 29 Régua com embalo.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Traga sujo" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **07 Rolagem para o lado** (`efeitos/07-rolagem-lateral.html`): A seção tem a altura da distância lateral, então 1 px de rolagem anda 1 px para o lado. As fotos andam um pouco mais devagar que os painéis.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **22 Cursor que revela a outra versão** (`efeitos/22-cursor-revela.html`): O cursor pinta uma máscara em canvas que vai sumindo sozinha. A segunda imagem só aparece onde a máscara está. As bolhas de tamanhos diferentes dão a borda de tinta.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Farol](carro-farol.md): automóveis de luxo. Tela preta, um farol redondo se abre como íris e revela o carro.
- [Giro](oficina-giro.md): oficina mecânica. A porta da oficina sobe como persiana e o conta-giros explica cada aviso do painel.
- [Quilate](banco-quilate.md): banco digital. O nome vira metal líquido e o reflexo corre com o cursor.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
