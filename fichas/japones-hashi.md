# Hashi

Restaurante japonês. Página, marca inventada para estudo de design.

Pratos com preço por cor: você pega até seis e a conta soma sozinha.

- Página viva: https://studio.enriquefernandes.com/modelos/japones-hashi.html
- Código: `modelos/japones-hashi.html`
- English: `fichas/en/japones-hashi.md`

## Cores

- fundo: `#f4efe6`
- texto: `#141414`
- marca: `#c8102e`
- detalhe: `#2f4f4a`
- superfície: `#e3dfd6`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Cartaz dividido.** Texto de um lado, imagem do outro, com três dados curtos. "Doze lugares no balcão"
2. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "O prato está passando" Efeito: 58 Monte o seu.
3. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
4. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Uma noite no balcão" Efeito: 57 Um dia em horários.
5. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
6. **Agenda com horários.** Dia e hora em botões, com confirmação no próprio botão. "Duas noites abertas" Efeito: 27 Botão que conta o envio.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.

## Parecidos

- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Lenha](pizzaria-lenha.md): pizzaria. A pizza gira no centro, troca de sabor e termina em cupom.
- [Poeira](carro-poeira.md): lançamento de utilitário. O jipe troca de cor na frente do nome e você escolhe o que vai no teto.
- [Eclipse](observatorio-eclipse.md): observatório astronômico. O cursor é a lua: por onde passa, o dia vira noite.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
