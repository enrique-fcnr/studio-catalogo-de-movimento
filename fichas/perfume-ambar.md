# Âmbar

Perfumaria de nicho. Página, marca inventada para estudo de design.

Luz quente em movimento no fundo e as notas do perfume em órbita do frasco.

- Página viva: https://studio.enriquefernandes.com/modelos/perfume-ambar.html
- Código: `modelos/perfume-ambar.html`
- English: `fichas/en/perfume-ambar.md`

## Cores

- fundo: `#1c0f08`
- texto: `#f8e7cf`
- marca: `#e08a2e`
- detalhe: `#a33d1f`
- superfície: `#2d1f17`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Luz viva com grão.** Manchas de luz lentas, com grão, e o título saindo do desfoque. "Cheiro de fim de tarde" Efeito: 39 Luz viva com grão, 17 Texto que sai do desfoque.
2. **Itens em órbita.** Itens giram em dois anéis em volta do principal. "Em volta do âmbar" Efeito: 60 Itens em órbita.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Muda na pele" Efeito: 57 Um dia em horários.
4. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Os quatro" Efeito: 18 Nome atrás do produto, com troca de sabor.
5. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Passe no pulso e espere. O perfume fala baixo" Efeito: 17 Texto que sai do desfoque.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Prove em casa" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **39 Luz viva com grão** (`efeitos/39-luz-com-grao.html`): Shader de uma passada: ruído deformado por ruído, três cores e grão por cima, que evita as faixas do degradê. O cursor puxa a luz. Roda em meia resolução.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **60 Itens em órbita** (`efeitos/60-orbita-de-itens.html`): Os itens andam em elipses inclinadas. O seno do ângulo decide tamanho, brilho e z-index, o que dá a sensação de passar por trás. Sob o cursor a órbita freia até quase parar.

## Parecidos

- [Subsolo](perfume-subsolo.md): perfumaria. A página desce pela terra seguindo uma raiz até o frasco.
- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.
- [Eclipse](observatorio-eclipse.md): observatório astronômico. O cursor é a lua: por onde passa, o dia vira noite.
- [Verniz](esmalteria-verniz.md): esmalteria. Leque de cores que abre na mão e um vidro de esmalte para cada humor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
