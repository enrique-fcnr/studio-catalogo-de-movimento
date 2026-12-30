# Radar

Rastreamento de veículos. Página, marca inventada para estudo de design.

Um ponto de luz corre o mapa e a página segue o caminhão até o destino.

- Página viva: https://studio.enriquefernandes.com/modelos/rastreio-radar.html
- Código: `modelos/rastreio-radar.html`
- English: `fichas/en/rastreio-radar.md`

## Cores

- fundo: `#0a0f1a`
- texto: `#e4ecf7`
- marca: `#2de2a6`
- detalhe: `#ff4d6d`
- superfície: `#1a202b`

## Letra

Títulos: Host Grotesk 500, corpo: Host Grotesk, cantos de 8px.

## Seções, em ordem

1. **Globo de pontos.** Globo que gira e pode ser arrastado, com rotas em curva. "Onde ele está agora?" Efeito: 42 Globo de pontos.
2. **Rota no mapa.** O trajeto se desenha e acende cada parada. "Uma entrega, minuto a minuto" Efeito: 10 Linha que se desenha e guia.
3. **Mosaico de blocos.** Blocos de tamanhos diferentes com tela, objeto ou cena. "Na mesa de quem cuida da frota" Efeito: 33 Interface do produto funcionando.
4. **Números que rolam.** Números grandes que contam ao aparecer. "Em uma frota de teste" Efeito: 21 Números que rolam.
5. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Por veículo"
6. **Nome em pontos.** O nome em pontos de impressão, que se afastam do cursor. "Durma. A gente olha" Efeito: 37 Nome em pontos de impressão.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **37 Nome em pontos de impressão** (`efeitos/37-reticula.html`): O nome é lido numa grade; cada célula vira um ponto com o tamanho da tinta ali. Perto do cursor os pontos abrem e esquentam de cor; o clique solta uma onda.
- **42 Globo de pontos** (`efeitos/42-globo-de-pontos.html`): Uns 5 mil pontos numa esfera, com os continentes aproximados por elipses. Pontos de trás somem, rotas são arcos que saem da superfície. Arraste para girar, com embalo.

## Parecidos

- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.
- [Recado](atendimento-recado.md): atendimento com ia. O celular responde ao vivo, e cada aba mostra um tipo de conversa.
- [Saldo](contabilidade-saldo.md): contabilidade. Números rolam numa tela azul-noite e o painel mostra o mês fechado.
- [Cunho](cripto-cunho.md): carteira digital de moedas. A moeda cai sobre o nome, amassa as letras e depois se abre em camadas.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
