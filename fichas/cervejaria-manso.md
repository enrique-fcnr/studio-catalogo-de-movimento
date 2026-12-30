# Manso

Cervejaria. Página, marca inventada para estudo de design.

Três cervejas, três cores de tela. A lata troca no centro e cada sabor ganha o próprio lugar.

- Página viva: https://studio.enriquefernandes.com/modelos/cervejaria-manso.html
- Código: `modelos/cervejaria-manso.html`
- English: `fichas/en/cervejaria-manso.md`

## Cores

- fundo: `#f3e7cf`
- texto: `#1d1a16`
- marca: `#c8401f`
- detalhe: `#f2b134`
- superfície: `#e3d8c1`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Nome atrás do produto.** O nome ocupa a tela, o produto fica na frente e trocar a versão muda cor, frase e objeto. "Escolha a cerveja" Efeito: 18 Nome atrás do produto, com troca de sabor.
2. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Cada uma tem seu lugar" Efeito: 30 Faixa de fotos que abre.
3. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
4. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "O que tem dentro" Efeito: 11 Produto que se abre em camadas.
5. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Tem Manso perto de você" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.

## Parecidos

- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.
- [Parafuso](conserto-parafuso.md): assistência de celular. O celular se desmonta na tela, parafuso por parafuso, e volta inteiro.
- [Capuz](moda-capuz.md): marca de moletom. Um moletom só, três cores, e a peça se abre em capuz, peito, bolso e punho.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
