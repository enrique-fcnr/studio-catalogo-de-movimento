# Nítida

Ótica. Página, marca inventada para estudo de design.

A tela começa fora de foco; por dentro da lente, tudo fica nítido.

- Página viva: https://studio.enriquefernandes.com/modelos/otica-nitida.html
- Código: `modelos/otica-nitida.html`
- English: `fichas/en/otica-nitida.md`

## Cores

- fundo: `#f4f1ea`
- texto: `#1b1b1f`
- marca: `#2f6b5e`
- detalhe: `#f2a65a`
- superfície: `#e4e1db`

## Letra

Títulos: Archivo estreita, peso 620, corpo: DM Sans, cantos de 40px.

## Seções, em ordem

1. **Cursor que revela.** Um círculo segue o cursor e mostra a outra versão da cena e do texto. "Está assim?" Efeito: 22 Cursor que revela a outra versão.
2. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Três armações" Efeito: 18 Nome atrás do produto, com troca de sabor.
3. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Ler o ônibus antes de ele passar" Efeito: 17 Texto que sai do desfoque.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Perto e longe na mesma lente" Efeito: 15 Feixe que transforma.
5. **Rota no mapa.** O trajeto se desenha e acende cada parada. "Do exame ao rosto" Efeito: 10 Linha que se desenha e guia.
6. **Nome em pontos.** O nome em pontos de impressão, que se afastam do cursor. "Venha ver" Efeito: 37 Nome em pontos de impressão.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **22 Cursor que revela a outra versão** (`efeitos/22-cursor-revela.html`): O cursor pinta uma máscara em canvas que vai sumindo sozinha. A segunda imagem só aparece onde a máscara está. As bolhas de tamanhos diferentes dão a borda de tinta.
- **37 Nome em pontos de impressão** (`efeitos/37-reticula.html`): O nome é lido numa grade; cada célula vira um ponto com o tamanho da tinta ali. Perto do cursor os pontos abrem e esquentam de cor; o clique solta uma onda.

## Parecidos

- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Subsolo](perfume-subsolo.md): perfumaria. A página desce pela terra seguindo uma raiz até o frasco.
- [Polido](detalhamento-polido.md): estética automotiva. Um pano de luz passa sobre a lataria e o risco some.
- [Grão](estudio-ia-grao.md): estúdio de imagem com ia. A paisagem é impressa em pontos e um texto digitado vira três imagens.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
