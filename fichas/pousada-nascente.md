# Nascente

Hospedagem na mata. Página, marca inventada para estudo de design.

Um voo só: sai do quarto, passa a piscina e sobe até a mata.

- Página viva: https://studio.enriquefernandes.com/modelos/pousada-nascente.html
- Código: `modelos/pousada-nascente.html`
- English: `fichas/en/pousada-nascente.md`

## Cores

- fundo: `#f2ecdd`
- texto: `#22301f`
- marca: `#5b7a3a`
- detalhe: `#d98b3a`
- superfície: `#e2decf`

## Letra

Títulos: Archivo fina, peso 280, corpo: DM Sans, cantos de 18px.

## Seções, em ordem

1. **Voo contínuo por cenas.** A câmera avança de uma cena para a outra sem corte, com uma frase por parada. Efeito: 02 Vídeo preso à rolagem, com capítulos.
2. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Aqui o barulho mais alto é o da água" Efeito: 17 Texto que sai do desfoque.
3. **Rolagem para o lado.** A rolagem vertical anda na horizontal, com barra de avanço. "Quatro quartos para escolher" Efeito: 07 Rolagem para o lado.
4. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Um dia aqui" Efeito: 57 Um dia em horários.
5. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Quando você vem?" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Traga pouca mala" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **02 Vídeo preso à rolagem, com capítulos** (`efeitos/02-video-na-rolagem.html`): A rolagem escolhe o quadro de uma sequência de imagens desenhada em canvas. As frases entram e saem em trechos fixos do percurso.
- **07 Rolagem para o lado** (`efeitos/07-rolagem-lateral.html`): A seção tem a altura da distância lateral, então 1 px de rolagem anda 1 px para o lado. As fotos andam um pouco mais devagar que os painéis.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.

## Parecidos

- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.
- [Escuna](nautica-escuna.md): passeios de barco. A câmera passa por mares diferentes e a rota se desenha de ilha em ilha.
- [Varanda](casas-varanda.md): condomínio de casas. A câmera chega voando, entra pela sala e sai pela varanda.
- [Barrica](vinicola-barrica.md): vinícola. A adega se abre em arco e cada mês da uva troca a cor da tela.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
