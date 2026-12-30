# Correnteza

Automação com ia. Página, marca inventada para estudo de design.

Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.

- Página viva: https://studio.enriquefernandes.com/modelos/automacao-correnteza.html
- Código: `modelos/automacao-correnteza.html`
- English: `fichas/en/automacao-correnteza.md`

## Cores

- fundo: `#04141c`
- texto: `#e2f4f6`
- marca: `#19d3d0`
- detalhe: `#ff8c5a`
- superfície: `#15252c`

## Letra

Títulos: DM Sans 650, corpo: DM Sans, cantos de 20px.

## Seções, em ordem

1. **Luz viva com grão.** Manchas de luz lentas, com grão, e o título saindo do desfoque. "Deixe correr" Efeito: 39 Luz viva com grão, 17 Texto que sai do desfoque.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Da nascente à foz" Efeito: 09 Cena presa com etapas.
4. **Itens em órbita.** Itens giram em dois anéis em volta do principal. "Liga no que você já usa" Efeito: 60 Itens em órbita.
5. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quantas tarefas repetidas por semana?" Efeito: 29 Régua com embalo.
6. **Perguntas que abrem.** Uma resposta por vez. "E se a água represar?"
7. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Solte a primeira tarefa" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **39 Luz viva com grão** (`efeitos/39-luz-com-grao.html`): Shader de uma passada: ruído deformado por ruído, três cores e grão por cima, que evita as faixas do degradê. O cursor puxa a luz. Roda em meia resolução.
- **60 Itens em órbita** (`efeitos/60-orbita-de-itens.html`): Os itens andam em elipses inclinadas. O seno do ângulo decide tamanho, brilho e z-index, o que dá a sensação de passar por trás. Sob o cursor a órbita freia até quase parar.

## Parecidos

- [Âmbar](perfume-ambar.md): perfumaria de nicho. Luz quente em movimento no fundo e as notas do perfume em órbita do frasco.
- [Orvalho](cha-orvalho.md): chá gelado. A lata cai sobre o nome e os ingredientes giram em volta dela.
- [Recado](atendimento-recado.md): atendimento com ia. O celular responde ao vivo, e cada aba mostra um tipo de conversa.
- [Verniz](esmalteria-verniz.md): esmalteria. Leque de cores que abre na mão e um vidro de esmalte para cada humor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
