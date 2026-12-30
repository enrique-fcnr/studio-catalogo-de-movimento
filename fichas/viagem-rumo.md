# Rumo

Agência de viagens. Página, marca inventada para estudo de design.

A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.

- Página viva: https://studio.enriquefernandes.com/modelos/viagem-rumo.html
- Código: `modelos/viagem-rumo.html`
- English: `fichas/en/viagem-rumo.md`

## Cores

- fundo: `#10222b`
- texto: `#f7ecd9`
- marca: `#ff8a4c`
- detalhe: `#7fd1c7`
- superfície: `#213138`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 22px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Da poltrona para a ilha" Efeito: 03 Janela que cresce até a tela inteira.
2. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "Quatro lugares para ir devagar" Efeito: 06 Cartões que se empilham.
3. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
4. **Globo de pontos.** Globo que gira e pode ser arrastado, com rotas em curva. "31 rotas saindo daqui" Efeito: 42 Globo de pontos.
5. **Rota no mapa.** O trajeto se desenha e acende cada parada. "Sete dias na Ilha do Farol" Efeito: 10 Linha que se desenha e guia.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Diga quando e quantos" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **42 Globo de pontos** (`efeitos/42-globo-de-pontos.html`): Uns 5 mil pontos numa esfera, com os continentes aproximados por elipses. Pontos de trás somem, rotas são arcos que saem da superfície. Arraste para girar, com embalo.

## Parecidos

- [Estalo](software-estalo.md): desenvolvimento de software. Partículas se juntam em sistema, foguete e aperto de mão.
- [Doca](cargas-doca.md): transporte de cargas. Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.
- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.
- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
