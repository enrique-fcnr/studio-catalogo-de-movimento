# Coado

Cafeteria. Página, marca inventada para estudo de design.

O dia passa em quatro xícaras e cada hora pinta a tela de uma cor.

- Página viva: https://studio.enriquefernandes.com/modelos/cafeteria-coado.html
- Código: `modelos/cafeteria-coado.html`
- English: `fichas/en/cafeteria-coado.md`

## Cores

- fundo: `#fbf6ee`
- texto: `#2e1a12`
- marca: `#8a4a22`
- detalhe: `#f0c27a`
- superfície: `#ece6de`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 20px.

## Seções, em ordem

1. **Objeto que esmaga o nome.** O produto cai, amassa o nome e a cor explode a partir da batida. Efeito: 51 Objeto que cai e esmaga o nome.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Uma xícara por hora" Efeito: 57 Um dia em horários.
4. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "No balcão"
5. **Fotos para arrastar.** Fotos soltas na mesa, que deslizam com embalo. "Mesa do canto" Efeito: 56 Fotos soltas para arrastar.
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Mais um?" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **51 Objeto que cai e esmaga o nome** (`efeitos/51-objeto-esmaga-nome.html`): O objeto cai por gravidade simples. No choque, a altura das letras vira 55% e volta com mola, a partir da linha de base, e a tela treme 8 px. A mesma mola serve para os dois.
- **56 Fotos soltas para arrastar** (`efeitos/56-fotos-soltas.html`): Cada foto vai para a frente ao ser pega, endireita enquanto está na mão e fica torta de novo ao soltar. A posição é em porcentagem da mesa, então sobrevive a mudar o tamanho da tela.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Casquinha](sorveteria-casquinha.md): sorveteria. Troque o sabor e a página inteira muda de cor, com o sorvete na frente do nome.
- [Fervura](cafe-fervura.md): cafeteria. A persiana sobe, o café aparece e uma TV antiga mostra os canais da casa.
- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.
- [Contraluz](fotografia-contraluz.md): portfólio de fotografia. A lente se abre, o retrato fica contra o sol e as fotos deslizam na mesa.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
