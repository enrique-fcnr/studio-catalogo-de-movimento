# Subida

Plataforma de carreira. Página, marca inventada para estudo de design.

A montanha fica por trás do título e a trilha se desenha semana a semana.

- Página viva: https://studio.enriquefernandes.com/modelos/carreira-subida.html
- Código: `modelos/carreira-subida.html`
- English: `fichas/en/carreira-subida.md`

## Cores

- fundo: `#fff8ec`
- texto: `#1b2440`
- marca: `#ff6b35`
- detalhe: `#3fa796`
- superfície: `#eee8df`

## Letra

Títulos: Archivo estreita, peso 620, corpo: DM Sans, cantos de 24px.

## Seções, em ordem

1. **Paisagem em camadas.** Título entre o céu e o morro; cada camada anda numa velocidade e o painel nasce de trás. "O próximo emprego fica mais acima" Efeito: 12 Painel que nasce atrás do morro.
2. **Rota no mapa.** O trajeto se desenha e acende cada parada. "Oito semanas" Efeito: 10 Linha que se desenha e guia.
3. **Celular com abas.** Um celular mostra a tela de cada recurso. "No bolso" Efeito: 33 Interface do produto funcionando, 09 Cena presa com etapas.
4. **Números que rolam.** Números grandes que contam ao aparecer. "Da turma de exemplo" Efeito: 21 Números que rolam.
5. **Nome que troca o retrato.** Passar pelo nome troca o retrato com um corte. "Quem já subiu" Efeito: 23 Lista grande com foto no cursor.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Olhe para trás e veja o tanto" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.

## Parecidos

- [Prosa](ia-prosa.md): plataforma de inteligência artificial. Paisagem feita de pontos e uma caixa de pedido que se digita sozinha.
- [Engrena](plataforma-engrena.md): plataforma de ia para empresas. Um campo de pedido se digita sozinho e o painel aparece pronto logo abaixo.
- [Portaria](condominio-portaria.md): aplicativo de condomínio. O celular fica parado no centro e cada aba acende uma função do prédio.
- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
