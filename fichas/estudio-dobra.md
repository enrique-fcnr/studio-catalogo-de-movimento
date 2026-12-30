# Dobra

Estúdio de design. Página, marca inventada para estudo de design.

Título em degraus com imagens dentro das palavras. O trabalho aparece antes da explicação.

- Página viva: https://studio.enriquefernandes.com/modelos/estudio-dobra.html
- Código: `modelos/estudio-dobra.html`
- English: `fichas/en/estudio-dobra.md`

## Cores

- fundo: `#f4f3ef`
- texto: `#15151a`
- marca: `#2b43ff`
- detalhe: `#ff7a5c`
- superfície: `#e3e2df`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 12px.

## Seções, em ordem

1. **Imagem dentro do título.** O título ocupa a tela em degraus, com imagens que crescem entre as palavras. Efeito: 54 Imagem no meio do título.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Lista grande com imagem.** Nomes enormes; a imagem segue o cursor. "Trabalhos" Efeito: 23 Lista grande com foto no cursor.
4. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Quatro semanas, sem mistério" Efeito: 09 Cena presa com etapas.
5. **Círculo que engole a tela.** Um círculo sobe e troca a cor e a frase da página. "Bonito é consequência" Efeito: 64 Círculo que engole a página.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Tem um projeto parado na gaveta?" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **54 Imagem no meio do título** (`efeitos/54-imagem-no-titulo.html`): A imagem mora num span com altura em em, então acompanha a letra em qualquer tela. A rolagem abre a largura de cada uma, uma depois da outra, e as palavras vizinhas dão espaço sozinhas.
- **64 Círculo que engole a página** (`efeitos/64-circulo-que-engole.html`): A segunda cena fica por cima, cortada por clip-path: circle(). O raio final é a distância até a quina mais longe, calculada pela medida da tela, então sempre cobre tudo. O círculo nasce de um ponto que já existia na primeira cena.

## Parecidos

- [Feira](estudio-feira.md): estúdio de criação. Um túnel de rótulos abre a página e você monta o pacote como quem escolhe fruta.
- [Burburinho](marketing-burburinho.md): marketing de conteúdo. Imagens entram no meio da frase e uma roda de palavras não para de falar.
- [Rubrica](advocacia-rubrica.md): direito empresarial. Preto, branco e vermelho só onde o contrato foi corrigido.
- [Grão](estudio-ia-grao.md): estúdio de imagem com ia. A paisagem é impressa em pontos e um texto digitado vira três imagens.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
