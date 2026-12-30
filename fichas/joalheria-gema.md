# Gema

Joalheria. Página, marca inventada para estudo de design.

Pontos soltos formam a pedra e depois o anel; a pedra se abre em partes com nome.

- Página viva: https://studio.enriquefernandes.com/modelos/joalheria-gema.html
- Código: `modelos/joalheria-gema.html`
- English: `fichas/en/joalheria-gema.md`

## Cores

- fundo: `#0f1413`
- texto: `#f0ede4`
- marca: `#4fc3a1`
- detalhe: `#d9b36a`
- superfície: `#202423`

## Letra

Títulos: Archivo fina, peso 280, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Pontos que viram formas.** Milhares de pontos montam um objeto e, na rolagem, viram o próximo. Efeito: 36 Partículas que viram formas.
2. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Cinquenta e sete faces" Efeito: 11 Produto que se abre em camadas.
3. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
4. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Prontas" Efeito: 18 Nome atrás do produto, com troca de sabor.
5. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Sob medida" Efeito: 09 Cena presa com etapas.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **36 Partículas que viram formas** (`efeitos/36-particulas.html`): Os pontos saem da leitura dos pixels de cada forma. A rolagem mistura a forma atual com a próxima, com um desvio no meio do caminho, e o cursor empurra.

## Parecidos

- [Escape](relogio-escape.md): relojoaria. Preto absoluto. O relógio se abre em camadas e cada peça diz seu nome.
- [Estalo](software-estalo.md): desenvolvimento de software. Partículas se juntam em sistema, foguete e aperto de mão.
- [Cunho](cripto-cunho.md): carteira digital de moedas. A moeda cai sobre o nome, amassa as letras e depois se abre em camadas.
- [Manso](cervejaria-manso.md): cervejaria. Três cervejas, três cores de tela. A lata troca no centro e cada sabor ganha o próprio lugar.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
