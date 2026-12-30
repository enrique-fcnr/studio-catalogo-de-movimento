# Doca

Transporte de cargas. Página, marca inventada para estudo de design.

Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.

- Página viva: https://studio.enriquefernandes.com/modelos/cargas-doca.html
- Código: `modelos/cargas-doca.html`
- English: `fichas/en/cargas-doca.md`

## Cores

- fundo: `#eae7dd`
- texto: `#14202b`
- marca: `#d9451e`
- detalhe: `#2a6f8f`
- superfície: `#dad8d0`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Imagem dentro do título.** O título ocupa a tela em degraus, com imagens que crescem entre as palavras. Efeito: 54 Imagem no meio do título.
2. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
3. **Rota no mapa.** O trajeto se desenha e acende cada parada. "De Santos a Belém" Efeito: 10 Linha que se desenha e guia.
4. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "O caminhão certo" Efeito: 30 Faixa de fotos que abre.
5. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Quanto pesa?" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **54 Imagem no meio do título** (`efeitos/54-imagem-no-titulo.html`): A imagem mora num span com altura em em, então acompanha a letra em qualquer tela. A rolagem abre a largura de cada uma, uma depois da outra, e as palavras vizinhas dão espaço sozinhas.

## Parecidos

- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.
- [Marfim](dentista-marfim.md): consultório odontológico. Título com imagens no meio e consulta explicada como conversa.
- [Arara](streetwear-arara.md): moda de rua. Peças correm no meio das palavras e a vitrine para em uma de cada vez.
- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
