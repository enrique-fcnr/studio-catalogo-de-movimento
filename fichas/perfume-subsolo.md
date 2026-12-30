# Subsolo

Perfumaria. Página, marca inventada para estudo de design.

A página desce pela terra seguindo uma raiz até o frasco.

- Página viva: https://studio.enriquefernandes.com/modelos/perfume-subsolo.html
- Código: `modelos/perfume-subsolo.html`
- English: `fichas/en/perfume-subsolo.md`

## Cores

- fundo: `#0c1512`
- texto: `#e6efe4`
- marca: `#55d6a5`
- detalhe: `#d8a24a`
- superfície: `#1c2522`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Luz viva com grão.** Manchas de luz lentas, com grão, e o título saindo do desfoque. "Perfume que nasce embaixo da terra" Efeito: 39 Luz viva com grão, 17 Texto que sai do desfoque.
2. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Siga a raiz" Efeito: 10 Linha que se desenha e guia.
3. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Do topo ao fundo" Efeito: 11 Produto que se abre em camadas.
4. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
5. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Três frascos" Efeito: 18 Nome atrás do produto, com troca de sabor.
6. **Chamada com quadro.** Chamada grande ao lado de uma cena. "Cheire antes de comprar"

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **39 Luz viva com grão** (`efeitos/39-luz-com-grao.html`): Shader de uma passada: ruído deformado por ruído, três cores e grão por cima, que evita as faixas do degradê. O cursor puxa a luz. Roda em meia resolução.

## Parecidos

- [Âmbar](perfume-ambar.md): perfumaria de nicho. Luz quente em movimento no fundo e as notas do perfume em órbita do frasco.
- [Alambique](cachaca-alambique.md): cachaçaria. Uma linha desce como gota, da cana ao barril, e liga as etapas.
- [Escape](relogio-escape.md): relojoaria. Preto absoluto. O relógio se abre em camadas e cada peça diz seu nome.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
