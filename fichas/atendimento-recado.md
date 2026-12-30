# Recado

Atendimento com ia. Página, marca inventada para estudo de design.

O celular responde ao vivo, e cada aba mostra um tipo de conversa.

- Página viva: https://studio.enriquefernandes.com/modelos/atendimento-recado.html
- Código: `modelos/atendimento-recado.html`
- English: `fichas/en/atendimento-recado.md`

## Cores

- fundo: `#0c0f0b`
- texto: `#eef5e8`
- marca: `#b6f23c`
- detalhe: `#3ddc97`
- superfície: `#1d201c`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 22px.

## Seções, em ordem

1. **Luz viva com grão.** Manchas de luz lentas, com grão, e o título saindo do desfoque. "Ninguém fica sem resposta" Efeito: 39 Luz viva com grão, 17 Texto que sai do desfoque.
2. **Celular com abas.** Um celular mostra a tela de cada recurso. "Três turnos, uma só conversa" Efeito: 33 Interface do produto funcionando, 09 Cena presa com etapas.
3. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Liga em uma tarde" Efeito: 09 Cena presa com etapas.
4. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
5. **Números que rolam.** Números grandes que contam ao aparecer. "Números de demonstração" Efeito: 21 Números que rolam.
6. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Pague por conversa"
7. **Nome em pontos.** O nome em pontos de impressão, que se afastam do cursor. "Deixe um recado" Efeito: 37 Nome em pontos de impressão.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **37 Nome em pontos de impressão** (`efeitos/37-reticula.html`): O nome é lido numa grade; cada célula vira um ponto com o tamanho da tinta ali. Perto do cursor os pontos abrem e esquentam de cor; o clique solta uma onda.
- **39 Luz viva com grão** (`efeitos/39-luz-com-grao.html`): Shader de uma passada: ruído deformado por ruído, três cores e grão por cima, que evita as faixas do degradê. O cursor puxa a luz. Roda em meia resolução.

## Parecidos

- [Saldo](contabilidade-saldo.md): contabilidade. Números rolam numa tela azul-noite e o painel mostra o mês fechado.
- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.
- [Prosa](ia-prosa.md): plataforma de inteligência artificial. Paisagem feita de pontos e uma caixa de pedido que se digita sozinha.
- [Cunho](cripto-cunho.md): carteira digital de moedas. A moeda cai sobre o nome, amassa as letras e depois se abre em camadas.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
