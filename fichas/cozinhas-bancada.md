# Bancada

Cozinhas planejadas. Página, marca inventada para estudo de design.

O croqui vira cozinha pronta ao arrastar a linha.

- Página viva: https://studio.enriquefernandes.com/modelos/cozinhas-bancada.html
- Código: `modelos/cozinhas-bancada.html`
- English: `fichas/en/cozinhas-bancada.md`

## Cores

- fundo: `#fbf8f3`
- texto: `#2a211c`
- marca: `#b8532f`
- detalhe: `#93a58a`
- superfície: `#ebe8e3`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 8px.

## Seções, em ordem

1. **Abertura que vira cartão.** A cena cheia encolhe até virar um cartão com a frase seguinte. "Cozinha é onde a festa acaba" Efeito: 05 Hero que encolhe e vira cartão.
2. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Do lápis à bancada" Efeito: 15 Feixe que transforma.
3. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Seis semanas" Efeito: 09 Cena presa com etapas.
4. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Do que é feita" Efeito: 30 Faixa de fotos que abre.
5. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Metros de bancada" Efeito: 29 Régua com embalo.
6. **Chamada com quadro.** Chamada grande ao lado de uma cena. "Convide a gente para um café"

## Efeitos

- **05 Hero que encolhe e vira cartão** (`efeitos/05-hero-encolhe.html`): A foto cheia encolhe até o tamanho exato do cartão do meio, e os vizinhos entram dos lados com um pequeno atraso.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.

## Parecidos

- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Quilate](banco-quilate.md): banco digital. O nome vira metal líquido e o reflexo corre com o cursor.
- [Giro](oficina-giro.md): oficina mecânica. A porta da oficina sobe como persiana e o conta-giros explica cada aviso do painel.
- [Alicerce](construtora-alicerce.md): construtora. A obra ocupa a tela, encolhe até virar cartão e segue em etapas com a cena presa.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
