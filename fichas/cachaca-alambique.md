# Alambique

Cachaçaria. Página, marca inventada para estudo de design.

Uma linha desce como gota, da cana ao barril, e liga as etapas.

- Página viva: https://studio.enriquefernandes.com/modelos/cachaca-alambique.html
- Código: `modelos/cachaca-alambique.html`
- English: `fichas/en/cachaca-alambique.md`

## Cores

- fundo: `#1d140c`
- texto: `#f5e6cb`
- marca: `#d98e2b`
- detalhe: `#5d7a3a`
- superfície: `#2d241a`

## Letra

Títulos: EB Garamond 700, corpo: DM Sans, cantos de 2px.

## Seções, em ordem

1. **Abertura que vira cartão.** A cena cheia encolhe até virar um cartão com a frase seguinte. "Devagar é o segredo" Efeito: 05 Hero que encolhe e vira cartão.
2. **Linha que guia.** Uma linha se desenha e passa por cada parada. "O caminho da gota" Efeito: 10 Linha que se desenha e guia.
3. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
4. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Três madeiras" Efeito: 18 Nome atrás do produto, com troca de sabor.
5. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Suba o morro" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **05 Hero que encolhe e vira cartão** (`efeitos/05-hero-encolhe.html`): A foto cheia encolhe até o tamanho exato do cartão do meio, e os vizinhos entram dos lados com um pequeno atraso.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.

## Parecidos

- [Escape](relogio-escape.md): relojoaria. Preto absoluto. O relógio se abre em camadas e cada peça diz seu nome.
- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Subsolo](perfume-subsolo.md): perfumaria. A página desce pela terra seguindo uma raiz até o frasco.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
