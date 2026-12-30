# Torque

Carro esportivo. Página, marca inventada para estudo de design.

O carro fica na frente do nome e troca de cor; os números correm como hodômetro.

- Página viva: https://studio.enriquefernandes.com/modelos/carro-torque.html
- Código: `modelos/carro-torque.html`
- English: `fichas/en/carro-torque.md`

## Cores

- fundo: `#111214`
- texto: `#f1f1ec`
- marca: `#ff3b1f`
- detalhe: `#c4c8ce`
- superfície: `#222324`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 2px.

## Seções, em ordem

1. **Nome atrás do produto.** O nome ocupa a tela, o produto fica na frente e trocar a versão muda cor, frase e objeto. "Cor da pintura" Efeito: 18 Nome atrás do produto, com troca de sabor.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. "Seis marchas, um pedal a mais e nenhuma tela no lugar do conta-giros." Efeito: 01 Texto que acende.
3. **Números que rolam.** Números grandes que contam ao aparecer. "Medido, não prometido" Efeito: 21 Números que rolam.
4. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "O instrumento principal" Efeito: 63 Ficha em volta do objeto.
5. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Dirija antes de decidir" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Escape](relogio-escape.md): relojoaria. Preto absoluto. O relógio se abre em camadas e cada peça diz seu nome.
- [Hashi](japones-hashi.md): restaurante japonês. Pratos com preço por cor: você pega até seis e a conta soma sozinha.
- [Farol](carro-farol.md): automóveis de luxo. Tela preta, um farol redondo se abre como íris e revela o carro.
- [Alambique](cachaca-alambique.md): cachaçaria. Uma linha desce como gota, da cana ao barril, e liga as etapas.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
