# Esteio

Software sob medida. Página, marca inventada para estudo de design.

O sistema se separa em camadas e cada uma diz o que faz.

- Página viva: https://studio.enriquefernandes.com/modelos/software-esteio.html
- Código: `modelos/software-esteio.html`
- English: `fichas/en/software-esteio.md`

## Cores

- fundo: `#ffffff`
- texto: `#14151a`
- marca: `#ff5a1f`
- detalhe: `#14151a`
- superfície: `#f3f3f1`

## Letra

Títulos: Host Grotesk 500, corpo: Host Grotesk, cantos de 8px.

## Seções, em ordem

1. **Paisagem em camadas.** Título entre o céu e o morro; cada camada anda numa velocidade e o painel nasce de trás. "Sistema que segura a operação" Efeito: 12 Painel que nasce atrás do morro.
2. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Um sistema por dentro" Efeito: 11 Produto que se abre em camadas.
3. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Fazemos para" Efeito: 61 Tambor de imagens.
4. **Mosaico de blocos.** Blocos de tamanhos diferentes com tela, objeto ou cena. "Peças que já deram certo" Efeito: 33 Interface do produto funcionando.
5. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "Como a gente entrega" Efeito: 06 Cartões que se empilham.
6. **Perguntas que abrem.** Uma resposta por vez. "Antes de assinar"
7. **Nome em pontos.** O nome em pontos de impressão, que se afastam do cursor. "Conte o problema, não a solução" Efeito: 37 Nome em pontos de impressão.

## Efeitos

- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **37 Nome em pontos de impressão** (`efeitos/37-reticula.html`): O nome é lido numa grade; cada célula vira um ponto com o tamanho da tinta ali. Perto do cursor os pontos abrem e esquentam de cor; o clique solta uma onda.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.

## Parecidos

- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.
- [Cunho](cripto-cunho.md): carteira digital de moedas. A moeda cai sobre o nome, amassa as letras e depois se abre em camadas.
- [Prosa](ia-prosa.md): plataforma de inteligência artificial. Paisagem feita de pontos e uma caixa de pedido que se digita sozinha.
- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
