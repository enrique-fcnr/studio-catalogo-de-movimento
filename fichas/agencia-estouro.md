# Estouro

Agência de eventos. Página, marca inventada para estudo de design.

Uma contagem até cem abre o palco, e adesivos de festa fogem do cursor.

- Página viva: https://studio.enriquefernandes.com/modelos/agencia-estouro.html
- Código: `modelos/agencia-estouro.html`
- English: `fichas/en/agencia-estouro.md`

## Cores

- fundo: `#ffef3d`
- texto: `#17120a`
- marca: `#ff3b7f`
- detalhe: `#2b59ff`
- superfície: `#eede39`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Carregamento que vira abertura.** A contagem de 0 a 100 abre a cena e já entrega o título. "Agora!" Efeito: 52 Carregamento que vira abertura.
2. **Adesivos que fogem.** Objetos recortados como adesivo flutuam e se afastam do cursor. "Tem gente demais? Ótimo" Efeito: 48 Adesivos que fogem do cursor.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "O dia da festa" Efeito: 57 Um dia em horários.
4. **Carrossel com foco.** O cartão do meio fica nítido e os vizinhos, desfocados. "Já estouramos" Efeito: 62 Carrossel com foco.
5. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "E quem limpa somos nós" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **48 Adesivos que fogem do cursor** (`efeitos/48-adesivos-que-fogem.html`): Cada adesivo guarda a posição de origem e é empurrado para longe do cursor, com força que cai com a distância; uma mola o traz de volta. A borda branca é drop-shadow repetido, então serve para qualquer desenho com fundo transparente.
- **52 Carregamento que vira abertura** (`efeitos/52-carregamento-vira-abertura.html`): O contador segue as imagens de verdade (Promise por imagem) e nunca fica mais de 2,5 s na tela. No fim, a barra cresce em altura e vira a própria foto de abertura; o número sai e o título entra.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **62 Carrossel com foco** (`efeitos/62-carrossel-com-foco.html`): A distância até o centro vira desfoque, tamanho e opacidade. A faixa de cartões tem scroll-snap de verdade, então o dedo, a roda do mouse e as setas funcionam sem código extra.

## Parecidos

- [Decalque](tatuagem-decalque.md): tatuagem colorida. Adesivos fogem do cursor na abertura e depois viram fotos para arrastar e montar a cartela.
- [Bolota](petshop-bolota.md): pet shop. A bola cai, amassa o nome da marca e a loja aparece logo depois.
- [Alarde](agencia-alarde.md): agência de marketing. Letra enorme, vermelho e um túnel de cartazes vindo na sua direção.
- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
