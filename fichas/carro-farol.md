# Farol

Automóveis de luxo. Página, marca inventada para estudo de design.

Tela preta, um farol redondo se abre como íris e revela o carro.

- Página viva: https://studio.enriquefernandes.com/modelos/carro-farol.html
- Código: `modelos/carro-farol.html`
- English: `fichas/en/carro-farol.md`

## Cores

- fundo: `#08090c`
- texto: `#f2f2f0`
- marca: `#e01e2b`
- detalhe: `#c9ccd3`
- superfície: `#1a1a1d`

## Letra

Títulos: Host Grotesk 300, corpo: Host Grotesk, cantos de 0px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Luz primeiro" Efeito: 03 Janela que cresce até a tela inteira.
2. **Rolagem para o lado.** A rolagem vertical anda na horizontal, com barra de avanço. "De perto" Efeito: 07 Rolagem para o lado.
3. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Sem adjetivo" Efeito: 63 Ficha em volta do objeto.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Dia e noite, a mesma linha" Efeito: 15 Feixe que transforma.
5. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Uma volta, sem vendedor" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **07 Rolagem para o lado** (`efeitos/07-rolagem-lateral.html`): A seção tem a altura da distância lateral, então 1 px de rolagem anda 1 px para o lado. As fotos andam um pouco mais devagar que os painéis.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Polido](detalhamento-polido.md): estética automotiva. Um pano de luz passa sobre a lataria e o risco some.
- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.
- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
