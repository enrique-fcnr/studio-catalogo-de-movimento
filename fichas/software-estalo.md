# Estalo

Desenvolvimento de software. Página, marca inventada para estudo de design.

Partículas se juntam em sistema, foguete e aperto de mão.

- Página viva: https://studio.enriquefernandes.com/modelos/software-estalo.html
- Código: `modelos/software-estalo.html`
- English: `fichas/en/software-estalo.md`

## Cores

- fundo: `#eef0ff`
- texto: `#12122b`
- marca: `#5b3df5`
- detalhe: `#ff8a3d`
- superfície: `#dedfef`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 14px.

## Seções, em ordem

1. **Pontos que viram formas.** Milhares de pontos montam um objeto e, na rolagem, viram o próximo. Efeito: 36 Partículas que viram formas.
2. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "O que sai daqui" Efeito: 06 Cartões que se empilham.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Um dia de entrega" Efeito: 57 Um dia em horários.
4. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. "Código bom é aquele que o próximo entende sem ligar para você." Efeito: 01 Texto que acende.
5. **Quem já usa.** Linha simples de nomes. "Marcas inventadas que já apertaram a mão"
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Conte a ideia torta" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **36 Partículas que viram formas** (`efeitos/36-particulas.html`): Os pontos saem da leitura dos pixels de cada forma. A rolagem mistura a forma atual com a próxima, com um desvio no meio do caminho, e o cursor empurra.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.

## Parecidos

- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.
- [Veredito](advogado-veredito.md): advocacia de tribunal. Folhas em branco e uma palavra de cada vez, como num julgamento.
- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.
- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
