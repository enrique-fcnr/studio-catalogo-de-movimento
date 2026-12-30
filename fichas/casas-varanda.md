# Varanda

Condomínio de casas. Página, marca inventada para estudo de design.

A câmera chega voando, entra pela sala e sai pela varanda.

- Página viva: https://studio.enriquefernandes.com/modelos/casas-varanda.html
- Código: `modelos/casas-varanda.html`
- English: `fichas/en/casas-varanda.md`

## Cores

- fundo: `#f7f1e5`
- texto: `#20352b`
- marca: `#c4633a`
- detalhe: `#8fb08c`
- superfície: `#e7e3d7`

## Letra

Títulos: Archivo estreita, peso 620, corpo: DM Sans, cantos de 20px.

## Seções, em ordem

1. **Voo contínuo por cenas.** A câmera avança de uma cena para a outra sem corte, com uma frase por parada. Efeito: 02 Vídeo preso à rolagem, com capítulos.
2. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
3. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Duas plantas e um quintal" Efeito: 30 Faixa de fotos que abre.
4. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Um domingo aqui"
5. **Agenda com horários.** Dia e hora em botões, com confirmação no próprio botão. "Venha num dia de sol" Efeito: 27 Botão que conta o envio.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Deixe a porta aberta" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **02 Vídeo preso à rolagem, com capítulos** (`efeitos/02-video-na-rolagem.html`): A rolagem escolhe o quadro de uma sequência de imagens desenhada em canvas. As frases entram e saem em trechos fixos do percurso.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.

## Parecidos

- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.
- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Escuna](nautica-escuna.md): passeios de barco. A câmera passa por mares diferentes e a rota se desenha de ilha em ilha.
- [Mirante](imoveis-mirante.md): imóveis de alto padrão. Um arco recorta o pôr do sol e cresce até ocupar a tela.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
