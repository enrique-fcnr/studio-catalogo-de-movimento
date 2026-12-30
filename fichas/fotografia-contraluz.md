# Contraluz

Portfólio de fotografia. Página, marca inventada para estudo de design.

A lente se abre, o retrato fica contra o sol e as fotos deslizam na mesa.

- Página viva: https://studio.enriquefernandes.com/modelos/fotografia-contraluz.html
- Código: `modelos/fotografia-contraluz.html`
- English: `fichas/en/fotografia-contraluz.md`

## Cores

- fundo: `#f4efe6`
- texto: `#17120f`
- marca: `#c9341f`
- detalhe: `#e9a13b`
- superfície: `#e3ded6`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Espere o sol" Efeito: 03 Janela que cresce até a tela inteira.
2. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
3. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Séries"
4. **Fotos para arrastar.** Fotos soltas na mesa, que deslizam com embalo. "Provas de contato" Efeito: 56 Fotos soltas para arrastar.
5. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
6. **Agenda com horários.** Dia e hora em botões, com confirmação no próprio botão. "Marque antes do pôr do sol" Efeito: 27 Botão que conta o envio.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **56 Fotos soltas para arrastar** (`efeitos/56-fotos-soltas.html`): Cada foto vai para a frente ao ser pega, endireita enquanto está na mão e fica torta de novo ao soltar. A posição é em porcentagem da mesa, então sobrevive a mudar o tamanho da tela.

## Parecidos

- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.
- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Hashi](japones-hashi.md): restaurante japonês. Pratos com preço por cor: você pega até seis e a conta soma sozinha.
- [Doca](cargas-doca.md): transporte de cargas. Caminhão, estrada e caixa entram no meio da frase, e a rota se desenha até a entrega.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
