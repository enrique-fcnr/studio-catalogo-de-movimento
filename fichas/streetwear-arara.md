# Arara

Moda de rua. Página, marca inventada para estudo de design.

Peças correm no meio das palavras e a vitrine para em uma de cada vez.

- Página viva: https://studio.enriquefernandes.com/modelos/streetwear-arara.html
- Código: `modelos/streetwear-arara.html`
- English: `fichas/en/streetwear-arara.md`

## Cores

- fundo: `#f7f7f2`
- texto: `#111111`
- marca: `#00a878`
- detalhe: `#ff4f79`
- superfície: `#e6e6e1`

## Letra

Títulos: Archivo larga, peso 900, caixa-alta, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Imagem dentro do título.** O título ocupa a tela em degraus, com imagens que crescem entre as palavras. Efeito: 54 Imagem no meio do título.
2. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "No cabide do meio" Efeito: 18 Nome atrás do produto, com troca de sabor.
3. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
4. **Rolagem para o lado.** A rolagem vertical anda na horizontal, com barra de avanço. "Lote 09, usado" Efeito: 07 Rolagem para o lado.
5. **Cupom que imprime.** Um cupom sai da impressora linha a linha. "Sacola de exemplo" Efeito: 65 Cupom que destaca.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "O próximo lote cai na sexta" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **07 Rolagem para o lado** (`efeitos/07-rolagem-lateral.html`): A seção tem a altura da distância lateral, então 1 px de rolagem anda 1 px para o lado. As fotos andam um pouco mais devagar que os painéis.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **54 Imagem no meio do título** (`efeitos/54-imagem-no-titulo.html`): A imagem mora num span com altura em em, então acompanha a letra em qualquer tela. A rolagem abre a largura de cada uma, uma depois da outra, e as palavras vizinhas dão espaço sozinhas.
- **65 Cupom que destaca** (`efeitos/65-cupom-que-destaca.html`): O canhoto gira em torno do último ponto do picote enquanto é puxado. Passou de 90 px, solta e cai; antes disso, volta. O recorte do picote é uma máscara de círculos. Enter também destaca.

## Parecidos

- [Esquina](streetwear-esquina.md): moda streetwear. Loja seca: roupa grande na tela, letra fina e nada competindo com a peça.
- [Doca](cargas-doca.md): transporte de cargas. Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.
- [Lenha](pizzaria-lenha.md): pizzaria. A pizza gira no centro, troca de sabor e termina em cupom.
- [Alarde](agencia-alarde.md): agência de marketing. Letra enorme, vermelho e um túnel de cartazes vindo na sua direção.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
