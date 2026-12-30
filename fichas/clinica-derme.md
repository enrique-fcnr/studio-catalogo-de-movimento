# Derme

Clínica de pele. Página, marca inventada para estudo de design.

Um arco cresce até virar a sala, com texto franco no lugar de promessa.

- Página viva: https://studio.enriquefernandes.com/modelos/clinica-derme.html
- Código: `modelos/clinica-derme.html`
- English: `fichas/en/clinica-derme.md`

## Cores

- fundo: `#fbf1ea`
- texto: `#33211c`
- marca: `#c9735a`
- detalhe: `#8fa89a`
- superfície: `#ece1db`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 44px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Pele não é filtro" Efeito: 03 Janela que cresce até a tela inteira.
2. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "O que tratamos" Efeito: 30 Faixa de fotos que abre.
3. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Em três visitas" Efeito: 10 Linha que se desenha e guia.
4. **Baralho para arrastar.** Depoimentos em pilha, que saem com o dedo. "Pacientes contam" Efeito: 32 Baralho para arrastar.
5. **Perguntas que abrem.** Uma resposta por vez. "Com franqueza"
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Venha sem maquiagem" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **32 Baralho para arrastar** (`efeitos/32-baralho.html`): O cartão da frente segue o dedo e gira um pouco. Jogado longe ou rápido, dá a volta e entra atrás da pilha; os outros avançam uma posição.

## Parecidos

- [Mirante](imoveis-mirante.md): imóveis de alto padrão. Um arco recorta o pôr do sol e cresce até ocupar a tela.
- [Respiro](psicologia-respiro.md): psicologia online. Paisagem em camadas: a chamada de vídeo nasce do morro e o céu escurece até o fim.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Marfim](dentista-marfim.md): consultório odontológico. Título com imagens no meio e consulta explicada como conversa.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
