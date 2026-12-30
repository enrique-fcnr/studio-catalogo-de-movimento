# Barrica

Vinícola. Página, marca inventada para estudo de design.

A adega se abre em arco e cada mês da uva troca a cor da tela.

- Página viva: https://studio.enriquefernandes.com/modelos/vinicola-barrica.html
- Código: `modelos/vinicola-barrica.html`
- English: `fichas/en/vinicola-barrica.md`

## Cores

- fundo: `#f5eee3`
- texto: `#2b1016`
- marca: `#7a1f34`
- detalhe: `#9a8f4a`
- superfície: `#e6ddd4`

## Letra

Títulos: Archivo fina, peso 280, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Um ano por garrafa" Efeito: 03 Janela que cresce até a tela inteira.
2. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Os meses da uva" Efeito: 57 Um dia em horários.
3. **Carrossel com foco.** O cartão do meio fica nítido e os vizinhos, desfocados. "Três garrafas" Efeito: 62 Carrossel com foco.
4. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Sirva, espere dez minutos e prove de novo. Já é outro" Efeito: 17 Texto que sai do desfoque.
5. **Cardápio com abas.** Abas grandes trocam a lista de itens e o desenho. "Venha provar"
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "A mesa está posta" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **62 Carrossel com foco** (`efeitos/62-carrossel-com-foco.html`): A distância até o centro vira desfoque, tamanho e opacidade. A faixa de cartões tem scroll-snap de verdade, então o dedo, a roda do mouse e as setas funcionam sem código extra.

## Parecidos

- [Mirante](imoveis-mirante.md): imóveis de alto padrão. Um arco recorta o pôr do sol e cresce até ocupar a tela.
- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Respiro](psicologia-respiro.md): psicologia online. Paisagem em camadas: a chamada de vídeo nasce do morro e o céu escurece até o fim.
- [Soleira](imobiliaria-soleira.md): imobiliária de bairro. Cada imóvel é uma porta: abra, entre e veja a rua do lado de dentro.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
