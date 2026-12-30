# Mirante

Imóveis de alto padrão. Página, marca inventada para estudo de design.

Um arco recorta o pôr do sol e cresce até ocupar a tela.

- Página viva: https://studio.enriquefernandes.com/modelos/imoveis-mirante.html
- Código: `modelos/imoveis-mirante.html`
- English: `fichas/en/imoveis-mirante.md`

## Cores

- fundo: `#f3eadc`
- texto: `#2b211b`
- marca: `#a8603a`
- detalhe: `#d9b98a`
- superfície: `#e4dbce`

## Letra

Títulos: Archivo fina, peso 280, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Doze casas, um horizonte" Efeito: 03 Janela que cresce até a tela inteira.
2. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Só mostramos casa em que a gente moraria" Efeito: 17 Texto que sai do desfoque.
3. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Disponíveis agora"
4. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Uma por dentro" Efeito: 30 Faixa de fotos que abre.
5. **Agenda com horários.** Dia e hora em botões, com confirmação no próprio botão. "Visitas às 17h" Efeito: 27 Botão que conta o envio.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Venha ver o sol descer" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.

## Parecidos

- [Barrica](vinicola-barrica.md): vinícola. A adega se abre em arco e cada mês da uva troca a cor da tela.
- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Derme](clinica-derme.md): clínica de pele. Um arco cresce até virar a sala, com texto franco no lugar de promessa.
- [Vão](arquitetura-vao.md): escritório de arquitetura. Uma porta abre na parede branca; atrás dela, a casa pronta.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
