# Beca

Faculdade. Página, marca inventada para estudo de design.

A palavra se parte e o capelo aparece no meio; no fim, capelos caem sobre o nome.

- Página viva: https://studio.enriquefernandes.com/modelos/faculdade-beca.html
- Código: `modelos/faculdade-beca.html`
- English: `fichas/en/faculdade-beca.md`

## Cores

- fundo: `#10214d`
- texto: `#f6f3e8`
- marca: `#ffc72c`
- detalhe: `#e4572e`
- superfície: `#213159`

## Letra

Títulos: EB Garamond 700, corpo: DM Sans, cantos de 6px.

## Seções, em ordem

1. **Título que se abre.** As duas metades do título se afastam e o objeto cresce no meio. Efeito: 49 Título que se abre.
2. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
3. **Lista grande com imagem.** Nomes enormes; a imagem segue o cursor. "Cursos" Efeito: 23 Lista grande com foto no cursor.
4. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "O campus a pé"
5. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Quatro anos" Efeito: 10 Linha que se desenha e guia.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "A prova é em novembro" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Joga para cima" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **49 Título que se abre** (`efeitos/49-titulo-que-se-abre.html`): As duas metades se afastam no mesmo passo em que o objeto cresce de 0 até o tamanho cheio, no espaço que elas deixam. Os detalhes entram só depois que a frase saiu do caminho.

## Parecidos

- [Raiz](implantes-raiz.md): clínica de implantes. O dente se abre em partes e explica o tratamento sem susto.
- [Navalha](barbearia-navalha.md): barbearia. O nome se parte em dois, a ferramenta aparece no corte e um papel rasgado separa as seções.
- [Doca](cargas-doca.md): transporte de cargas. Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.
- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
