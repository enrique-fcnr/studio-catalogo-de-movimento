# Restinga

Lançamento na praia. Página, marca inventada para estudo de design.

A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.

- Página viva: https://studio.enriquefernandes.com/modelos/lancamento-restinga.html
- Código: `modelos/lancamento-restinga.html`
- English: `fichas/en/lancamento-restinga.md`

## Cores

- fundo: `#f6efe0`
- texto: `#123a44`
- marca: `#e76f3c`
- detalhe: `#7cc3bd`
- superfície: `#e5e1d4`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 32px.

## Seções, em ordem

1. **Voo contínuo por cenas.** A câmera avança de uma cena para a outra sem corte, com uma frase por parada. Efeito: 02 Vídeo preso à rolagem, com capítulos.
2. **Mosaico de blocos.** Blocos de tamanhos diferentes com tela, objeto ou cena. "Do lado de fora" Efeito: 33 Interface do produto funcionando.
3. **Lista grande com imagem.** Nomes enormes; a imagem segue o cursor. "Quatro plantas" Efeito: 23 Lista grande com foto no cursor.
4. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
5. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Venha com roupa de banho" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "A maré está boa" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **02 Vídeo preso à rolagem, com capítulos** (`efeitos/02-video-na-rolagem.html`): A rolagem escolhe o quadro de uma sequência de imagens desenhada em canvas. As frases entram e saem em trechos fixos do percurso.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.

## Parecidos

- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Varanda](casas-varanda.md): condomínio de casas. A câmera chega voando, entra pela sala e sai pela varanda.
- [Subida](carreira-subida.md): plataforma de carreira. A montanha fica por trás do título e a trilha se desenha semana a semana.
- [Prosa](ia-prosa.md): plataforma de inteligência artificial. Paisagem feita de pontos e uma caixa de pedido que se digita sozinha.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
