# Verniz

Esmalteria. Página, marca inventada para estudo de design.

Leque de cores que abre na mão e um vidro de esmalte para cada humor.

- Página viva: https://studio.enriquefernandes.com/modelos/esmalteria-verniz.html
- Código: `modelos/esmalteria-verniz.html`
- English: `fichas/en/esmalteria-verniz.md`

## Cores

- fundo: `#fff7f3`
- texto: `#2c1020`
- marca: `#e4315f`
- detalhe: `#ffb8a1`
- superfície: `#efe6e3`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 30px.

## Seções, em ordem

1. **Roda de cartões.** Cartões giram em volta do título conforme a rolagem. "Que cor é hoje?" Efeito: 50 Roda de cartões.
2. **Cartões em leque.** Os cartões abrem como baralho e o escolhido sobe. "Coleção Feira" Efeito: 31 Cartões em leque.
3. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
4. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "Cardápio"
5. **Itens em órbita.** Itens giram em dois anéis em volta do principal. "Tudo o que é usado em você" Efeito: 60 Itens em órbita.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Sente. A cor a gente resolve" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **31 Cartões em leque** (`efeitos/31-leque.html`): Os cartões giram em torno de um ponto bem abaixo da tela. O que está sob o cursor sobe e os vizinhos abrem espaço conforme a distância.
- **50 Roda de cartões** (`efeitos/50-roda-de-cartoes.html`): Os cartões ficam presos numa roda cujo centro está abaixo da tela. A rolagem gira a roda em passos que assentam: a volta é contínua, mas passa por uma curva que freia em cada cartão.
- **60 Itens em órbita** (`efeitos/60-orbita-de-itens.html`): Os itens andam em elipses inclinadas. O seno do ângulo decide tamanho, brilho e z-index, o que dá a sensação de passar por trás. Sob o cursor a órbita freia até quase parar.

## Parecidos

- [Eclipse](observatorio-eclipse.md): observatório astronômico. O cursor é a lua: por onde passa, o dia vira noite.
- [Orvalho](cha-orvalho.md): chá gelado. A lata cai sobre o nome e os ingredientes giram em volta dela.
- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.
- [Vitral](portfolio-vitral.md): portfólio de web designer. Páginas em volta do título como cacos de vidro colorido, girando com a rolagem.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
