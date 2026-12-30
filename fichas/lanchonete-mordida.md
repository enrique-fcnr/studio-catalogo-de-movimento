# Mordida

Lanchonete. Página, marca inventada para estudo de design.

Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.

- Página viva: https://studio.enriquefernandes.com/modelos/lanchonete-mordida.html
- Código: `modelos/lanchonete-mordida.html`
- English: `fichas/en/lanchonete-mordida.md`

## Cores

- fundo: `#ffd12e`
- texto: `#3a120b`
- marca: `#e5342a`
- detalhe: `#2f9e55`
- superfície: `#fff3c4`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 24px.

## Seções, em ordem

1. **Adesivos que fogem.** Objetos recortados como adesivo flutuam e se afastam do cursor. "Fome tem hora. É agora" Efeito: 48 Adesivos que fogem do cursor.
2. **Papel rasgado.** Borda de papel rasgado entre duas cores. Efeito: 68 Papel que rasga.
3. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "O que sai mais" Efeito: 30 Faixa de fotos que abre.
4. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
5. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Monte o combo" Efeito: 58 Monte o seu.
6. **Perguntas em conversa.** As dúvidas viram uma conversa com resposta digitada. "Pergunta que chega todo dia" Efeito: 59 Perguntas em conversa.
7. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Deu fome?" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **48 Adesivos que fogem do cursor** (`efeitos/48-adesivos-que-fogem.html`): Cada adesivo guarda a posição de origem e é empurrado para longe do cursor, com força que cai com a distância; uma mola o traz de volta. A borda branca é drop-shadow repetido, então serve para qualquer desenho com fundo transparente.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **59 Perguntas em conversa** (`efeitos/59-perguntas-em-conversa.html`): A pergunta tocada sai da lista e vira balão; três pontos esperam conforme o tamanho da resposta, no máximo 1,1 s. A lista de baixo mostra só o que falta perguntar. O histórico é aria-live, então o leitor de tela acompanha.
- **68 Papel que rasga** (`efeitos/68-papel-rasgado.html`): A folha de cima é uma imagem cortada em duas por clip-path com a mesma linha irregular, gerada uma vez com sorteio fixo. As metades se afastam e giram; a borda branca é uma cópia da mesma linha, um pouco deslocada.

## Parecidos

- [Cuia](acai-cuia.md): açaiteria. A tigela gira no meio da página e recebe o que você escolher por cima.
- [Parafuso](conserto-parafuso.md): assistência de celular. O celular se desmonta na tela, parafuso por parafuso, e volta inteiro.
- [Glacê](confeitaria-glace.md): confeitaria. Doces viram adesivos que fogem do cursor, e a caixa se enche a cada clique.
- [Navalha](barbearia-navalha.md): barbearia. O nome se parte em dois, a ferramenta aparece no corte e um papel rasgado separa as seções.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
