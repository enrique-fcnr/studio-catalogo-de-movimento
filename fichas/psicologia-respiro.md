# Respiro

Psicologia online. Página, marca inventada para estudo de design.

Paisagem em camadas: a chamada de vídeo nasce do morro e o céu escurece até o fim.

- Página viva: https://studio.enriquefernandes.com/modelos/psicologia-respiro.html
- Código: `modelos/psicologia-respiro.html`
- English: `fichas/en/psicologia-respiro.md`

## Cores

- fundo: `#eaf4ef`
- texto: `#1d3a3a`
- marca: `#2f7d6b`
- detalhe: `#f3a8a0`
- superfície: `#dbe6e1`

## Letra

Títulos: EB Garamond regular, corpo: DM Sans, cantos de 28px.

## Seções, em ordem

1. **Paisagem em camadas.** Título entre o céu e o morro; cada camada anda numa velocidade e o painel nasce de trás. "Fale no seu tempo" Efeito: 12 Painel que nasce atrás do morro.
2. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Você não precisa chegar sabendo o que dizer" Efeito: 17 Texto que sai do desfoque.
3. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Os primeiros passos" Efeito: 10 Linha que se desenha e guia.
4. **Carrossel com foco.** O cartão do meio fica nítido e os vizinhos, desfocados. "Lugares por onde se passa" Efeito: 62 Carrossel com foco.
5. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Preço claro"
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Pode ser hoje" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **62 Carrossel com foco** (`efeitos/62-carrossel-com-foco.html`): A distância até o centro vira desfoque, tamanho e opacidade. A faixa de cartões tem scroll-snap de verdade, então o dedo, a roda do mouse e as setas funcionam sem código extra.

## Parecidos

- [Barrica](vinicola-barrica.md): vinícola. A adega se abre em arco e cada mês da uva troca a cor da tela.
- [Escuna](nautica-escuna.md): passeios de barco. A câmera passa por mares diferentes e a rota se desenha de ilha em ilha.
- [Derme](clinica-derme.md): clínica de pele. Um arco cresce até virar a sala, com texto franco no lugar de promessa.
- [Prosa](ia-prosa.md): plataforma de inteligência artificial. Paisagem feita de pontos e uma caixa de pedido que se digita sozinha.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
