# Glacê

Confeitaria. Página, marca inventada para estudo de design.

Doces viram adesivos que fogem do cursor, e a caixa se enche a cada clique.

- Página viva: https://studio.enriquefernandes.com/modelos/confeitaria-glace.html
- Código: `modelos/confeitaria-glace.html`
- English: `fichas/en/confeitaria-glace.md`

## Cores

- fundo: `#fff4e4`
- texto: `#3b1420`
- marca: `#ff6f91`
- detalhe: `#ffd95a`
- superfície: `#ffe3d6`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 26px.

## Seções, em ordem

1. **Adesivos que fogem.** Objetos recortados como adesivo flutuam e se afastam do cursor. "Doce antes do almoço" Efeito: 48 Adesivos que fogem do cursor.
2. **Grade de produtos.** Produtos em grade, com tamanhos ou detalhe ao passar o mouse. "Na vitrine hoje"
3. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Monte sua caixa" Efeito: 58 Monte o seu.
4. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Cheira a" Efeito: 61 Tambor de imagens.
5. **Perguntas que abrem.** Uma resposta por vez. "Antes de encomendar"
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Guarde a última mordida" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **48 Adesivos que fogem do cursor** (`efeitos/48-adesivos-que-fogem.html`): Cada adesivo guarda a posição de origem e é empurrado para longe do cursor, com força que cai com a distância; uma mola o traz de volta. A borda branca é drop-shadow repetido, então serve para qualquer desenho com fundo transparente.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.

## Parecidos

- [Cuia](acai-cuia.md): açaiteria. A tigela gira no meio da página e recebe o que você escolher por cima.
- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.
- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.
- [Caroço](sucos-caroco.md): sucos naturais. A garrafa muda de fruta e a tela inteira muda de cor junto.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
