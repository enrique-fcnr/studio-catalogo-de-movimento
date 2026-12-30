# Ravi

Portfólio de programador. Página, marca inventada para estudo de design.

Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.

- Página viva: https://studio.enriquefernandes.com/modelos/portfolio-ravi.html
- Código: `modelos/portfolio-ravi.html`
- English: `fichas/en/portfolio-ravi.md`

## Cores

- fundo: `#0f0f12`
- texto: `#f4f4f1`
- marca: `#ff4438`
- detalhe: `#6d7cff`
- superfície: `#202023`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Página montada ao vivo.** Cursores com nome selecionam e preenchem cada bloco da abertura. "Eu monto o que você desenha" Efeito: 47 Página montada ao vivo.
2. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Trabalho com" Efeito: 61 Tambor de imagens.
3. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "Projetos" Efeito: 06 Cartões que se empilham.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Do rascunho ao ar" Efeito: 15 Feixe que transforma.
5. **Mosaico de blocos.** Blocos de tamanhos diferentes com tela, objeto ou cena. "O resto da mesa" Efeito: 33 Interface do produto funcionando.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Me conte o prazo" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **47 Página montada ao vivo** (`efeitos/47-pagina-montada.html`): Uma lista de passos diz onde cada cursor vai, o que ele seleciona e que classe liga. O contorno com quatro quinas segue o bloco escolhido por medida real, então funciona em qualquer tamanho de tela.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.

## Parecidos

- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.
- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.
- [Vitral](portfolio-vitral.md): portfólio de web designer. Páginas em volta do título como cacos de vidro colorido, girando com a rolagem.
- [Contraluz](fotografia-contraluz.md): portfólio de fotografia. A lente se abre, o retrato fica contra o sol e as fotos deslizam na mesa.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
