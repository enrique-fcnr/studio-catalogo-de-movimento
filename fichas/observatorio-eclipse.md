# Eclipse

Observatório astronômico. Página, marca inventada para estudo de design.

O cursor é a lua: por onde passa, o dia vira noite.

- Página viva: https://studio.enriquefernandes.com/modelos/observatorio-eclipse.html
- Código: `modelos/observatorio-eclipse.html`
- English: `fichas/en/observatorio-eclipse.md`

## Cores

- fundo: `#f5f3ec`
- texto: `#111116`
- marca: `#3b46a8`
- detalhe: `#e8b84a`
- superfície: `#e4e2dc`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 2px.

## Seções, em ordem

1. **Cursor que revela.** Um círculo segue o cursor e mostra a outra versão da cena e do texto. "De dia, um morro" Efeito: 22 Cursor que revela a outra versão.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Uma noite aqui" Efeito: 57 Um dia em horários.
4. **Itens em órbita.** Itens giram em dois anéis em volta do principal. "O que dá para ver em março" Efeito: 60 Itens em órbita.
5. **Agenda com horários.** Dia e hora em botões, com confirmação no próprio botão. "Noites sem lua são as melhores" Efeito: 27 Botão que conta o envio.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Apague a luz do celular" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **22 Cursor que revela a outra versão** (`efeitos/22-cursor-revela.html`): O cursor pinta uma máscara em canvas que vai sumindo sozinha. A segunda imagem só aparece onde a máscara está. As bolhas de tamanhos diferentes dão a borda de tinta.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **60 Itens em órbita** (`efeitos/60-orbita-de-itens.html`): Os itens andam em elipses inclinadas. O seno do ângulo decide tamanho, brilho e z-index, o que dá a sensação de passar por trás. Sob o cursor a órbita freia até quase parar.

## Parecidos

- [Verniz](esmalteria-verniz.md): esmalteria. Leque de cores que abre na mão e um vidro de esmalte para cada humor.
- [Âmbar](perfume-ambar.md): perfumaria de nicho. Luz quente em movimento no fundo e as notas do perfume em órbita do frasco.
- [Orvalho](cha-orvalho.md): chá gelado. A lata cai sobre o nome e os ingredientes giram em volta dela.
- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
