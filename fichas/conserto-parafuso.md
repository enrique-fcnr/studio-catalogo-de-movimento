# Parafuso

Assistência de celular. Página, marca inventada para estudo de design.

O celular se desmonta na tela, parafuso por parafuso, e volta inteiro.

- Página viva: https://studio.enriquefernandes.com/modelos/conserto-parafuso.html
- Código: `modelos/conserto-parafuso.html`
- English: `fichas/en/conserto-parafuso.md`

## Cores

- fundo: `#f3f3ee`
- texto: `#15171a`
- marca: `#1a6bff`
- detalhe: `#ffcf33`
- superfície: `#e2e3de`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 20px.

## Seções, em ordem

1. **Objeto que esmaga o nome.** O produto cai, amassa o nome e a cor explode a partir da batida. Efeito: 51 Objeto que cai e esmaga o nome.
2. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "O que tem dentro" Efeito: 11 Produto que se abre em camadas.
3. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "O que ele tem?" Efeito: 30 Faixa de fotos que abre.
4. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "Preço antes de abrir"
5. **Perguntas em conversa.** As dúvidas viram uma conversa com resposta digitada. "Antes de trazer" Efeito: 59 Perguntas em conversa.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Sobrou algum?" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **51 Objeto que cai e esmaga o nome** (`efeitos/51-objeto-esmaga-nome.html`): O objeto cai por gravidade simples. No choque, a altura das letras vira 55% e volta com mola, a partir da linha de base, e a tela treme 8 px. A mesma mola serve para os dois.
- **59 Perguntas em conversa** (`efeitos/59-perguntas-em-conversa.html`): A pergunta tocada sai da lista e vira balão; três pontos esperam conforme o tamanho da resposta, no máximo 1,1 s. A lista de baixo mostra só o que falta perguntar. O histórico é aria-live, então o leitor de tela acompanha.

## Parecidos

- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.
- [Carga](academia-carga.md): academia. Peso cai na tela, treme o nome e a régua calcula seus discos.
- [Focinho](veterinaria-focinho.md): clínica veterinária. O bicho olha para o cursor, fala com o dono e a ficha tem cara de brinquedo.
- [Manso](cervejaria-manso.md): cervejaria. Três cervejas, três cores de tela. A lata troca no centro e cada sabor ganha o próprio lugar.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
