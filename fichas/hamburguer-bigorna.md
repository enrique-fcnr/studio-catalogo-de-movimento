# Bigorna

Hamburgueria. Página, marca inventada para estudo de design.

O lanche cai, amassa o nome e a tela explode em cor.

- Página viva: https://studio.enriquefernandes.com/modelos/hamburguer-bigorna.html
- Código: `modelos/hamburguer-bigorna.html`
- English: `fichas/en/hamburguer-bigorna.md`

## Cores

- fundo: `#14100e`
- texto: `#fff2dc`
- marca: `#e8321f`
- detalhe: `#ffc22e`
- superfície: `#26211d`

## Letra

Títulos: Archivo peso 900, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Objeto que esmaga o nome.** O produto cai, amassa o nome e a cor explode a partir da batida. Efeito: 51 Objeto que cai e esmaga o nome.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "Na chapa"
4. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Quem está na chapa" Efeito: 30 Faixa de fotos que abre.
5. **Cupom que imprime.** Um cupom sai da impressora linha a linha. "Conta que cabe no bolso" Efeito: 65 Cupom que destaca.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Aberto até a carne acabar" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **51 Objeto que cai e esmaga o nome** (`efeitos/51-objeto-esmaga-nome.html`): O objeto cai por gravidade simples. No choque, a altura das letras vira 55% e volta com mola, a partir da linha de base, e a tela treme 8 px. A mesma mola serve para os dois.
- **65 Cupom que destaca** (`efeitos/65-cupom-que-destaca.html`): O canhoto gira em torno do último ponto do picote enquanto é puxado. Passou de 90 px, solta e cai; antes disso, volta. O recorte do picote é uma máscara de círculos. Enter também destaca.

## Parecidos

- [Orvalho](cha-orvalho.md): chá gelado. A lata cai sobre o nome e os ingredientes giram em volta dela.
- [Carga](academia-carga.md): academia. Peso cai na tela, treme o nome e a régua calcula seus discos.
- [Lenha](pizzaria-lenha.md): pizzaria. A pizza gira no centro, troca de sabor e termina em cupom.
- [Cunho](cripto-cunho.md): carteira digital de moedas. A moeda cai sobre o nome, amassa as letras e depois se abre em camadas.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
