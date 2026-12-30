# Carga

Academia. Página, marca inventada para estudo de design.

Peso cai na tela, treme o nome e a régua calcula seus discos.

- Página viva: https://studio.enriquefernandes.com/modelos/academia-carga.html
- Código: `modelos/academia-carga.html`
- English: `fichas/en/academia-carga.md`

## Cores

- fundo: `#0f1010`
- texto: `#f3f5ea`
- marca: `#dcff3c`
- detalhe: `#ff5a36`
- superfície: `#202120`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Objeto que esmaga o nome.** O produto cai, amassa o nome e a cor explode a partir da batida. Efeito: 51 Objeto que cai e esmaga o nome.
2. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quanto você levanta?" Efeito: 29 Régua com embalo.
3. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Quatro salas" Efeito: 30 Faixa de fotos que abre.
4. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "Que horas você vem?"
5. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Sem fidelidade"
6. **Perguntas em conversa.** As dúvidas viram uma conversa com resposta digitada. "Vergonha é normal" Efeito: 59 Perguntas em conversa.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Mais uma repetição" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **51 Objeto que cai e esmaga o nome** (`efeitos/51-objeto-esmaga-nome.html`): O objeto cai por gravidade simples. No choque, a altura das letras vira 55% e volta com mola, a partir da linha de base, e a tela treme 8 px. A mesma mola serve para os dois.
- **59 Perguntas em conversa** (`efeitos/59-perguntas-em-conversa.html`): A pergunta tocada sai da lista e vira balão; três pontos esperam conforme o tamanho da resposta, no máximo 1,1 s. A lista de baixo mostra só o que falta perguntar. O histórico é aria-live, então o leitor de tela acompanha.

## Parecidos

- [Parafuso](conserto-parafuso.md): assistência de celular. O celular se desmonta na tela, parafuso por parafuso, e volta inteiro.
- [Bigorna](hamburguer-bigorna.md): hamburgueria. O lanche cai, amassa o nome e a tela explode em cor.
- [Orvalho](cha-orvalho.md): chá gelado. A lata cai sobre o nome e os ingredientes giram em volta dela.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
