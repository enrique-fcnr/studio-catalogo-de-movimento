# Escuna

Passeios de barco. Página, marca inventada para estudo de design.

A câmera passa por mares diferentes e a rota se desenha de ilha em ilha.

- Página viva: https://studio.enriquefernandes.com/modelos/nautica-escuna.html
- Código: `modelos/nautica-escuna.html`
- English: `fichas/en/nautica-escuna.md`

## Cores

- fundo: `#fbf4e6`
- texto: `#0f2a3d`
- marca: `#e2572b`
- detalhe: `#4fa9b8`
- superfície: `#e9e5d9`

## Letra

Títulos: EB Garamond 700, corpo: DM Sans, cantos de 16px.

## Seções, em ordem

1. **Voo contínuo por cenas.** A câmera avança de uma cena para a outra sem corte, com uma frase por parada. Efeito: 02 Vídeo preso à rolagem, com capítulos.
2. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "O celular perde o sinal às oito. Ninguém reclamou até hoje" Efeito: 17 Texto que sai do desfoque.
3. **Rota no mapa.** O trajeto se desenha e acende cada parada. "O caminho" Efeito: 10 Linha que se desenha e guia.
4. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "O barco, de cima a baixo" Efeito: 11 Produto que se abre em camadas.
5. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Lugar a bordo"
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Tem vento amanhã" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **02 Vídeo preso à rolagem, com capítulos** (`efeitos/02-video-na-rolagem.html`): A rolagem escolhe o quadro de uma sequência de imagens desenhada em canvas. As frases entram e saem em trechos fixos do percurso.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.

## Parecidos

- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Respiro](psicologia-respiro.md): psicologia online. Paisagem em camadas: a chamada de vídeo nasce do morro e o céu escurece até o fim.
- [Varanda](casas-varanda.md): condomínio de casas. A câmera chega voando, entra pela sala e sai pela varanda.
- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
