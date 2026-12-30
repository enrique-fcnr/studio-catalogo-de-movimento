# Alicerce

Construtora. Página, marca inventada para estudo de design.

A obra ocupa a tela, encolhe até virar cartão e segue em etapas com a cena presa.

- Página viva: https://studio.enriquefernandes.com/modelos/construtora-alicerce.html
- Código: `modelos/construtora-alicerce.html`
- English: `fichas/en/construtora-alicerce.md`

## Cores

- fundo: `#efede6`
- texto: `#1f2320`
- marca: `#f2a900`
- detalhe: `#4b6b7d`
- superfície: `#dfded7`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Abertura que vira cartão.** A cena cheia encolhe até virar um cartão com a frase seguinte. "De baixo para cima" Efeito: 05 Hero que encolhe e vira cartão.
2. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "A obra em cinco andares" Efeito: 09 Cena presa com etapas.
3. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
4. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Entregues"
5. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Quanto custa?" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **05 Hero que encolhe e vira cartão** (`efeitos/05-hero-encolhe.html`): A foto cheia encolhe até o tamanho exato do cartão do meio, e os vizinhos entram dos lados com um pequeno atraso.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.

## Parecidos

- [Veredito](advogado-veredito.md): advocacia de tribunal. Folhas em branco e uma palavra de cada vez, como num julgamento.
- [Doca](cargas-doca.md): transporte de cargas. Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.
- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.
- [Estalo](software-estalo.md): desenvolvimento de software. Partículas se juntam em sistema, foguete e aperto de mão.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
