# Giz

Escola. Página, marca inventada para estudo de design.

Lousa preta, cores de giz e cadernos que se empilham.

- Página viva: https://studio.enriquefernandes.com/modelos/escola-giz.html
- Código: `modelos/escola-giz.html`
- English: `fichas/en/escola-giz.md`

## Cores

- fundo: `#1f2a26`
- texto: `#f6f3e6`
- marca: `#ffd84d`
- detalhe: `#ff7f6b`
- superfície: `#2f3934`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 14px.

## Seções, em ordem

1. **Adesivos que fogem.** Objetos recortados como adesivo flutuam e se afastam do cursor. "Aqui se pergunta mais do que se responde" Efeito: 48 Adesivos que fogem do cursor.
2. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Hoje a aula é de" Efeito: 61 Tambor de imagens.
3. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "Três cadernos" Efeito: 06 Cartões que se empilham.
4. **Fotos para arrastar.** Fotos soltas na mesa, que deslizam com embalo. "Mural da semana" Efeito: 56 Fotos soltas para arrastar.
5. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Um dia de escola" Efeito: 57 Um dia em horários.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Venha num dia comum" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.
- **48 Adesivos que fogem do cursor** (`efeitos/48-adesivos-que-fogem.html`): Cada adesivo guarda a posição de origem e é empurrado para longe do cursor, com força que cai com a distância; uma mola o traz de volta. A borda branca é drop-shadow repetido, então serve para qualquer desenho com fundo transparente.
- **56 Fotos soltas para arrastar** (`efeitos/56-fotos-soltas.html`): Cada foto vai para a frente ao ser pega, endireita enquanto está na mão e fica torta de novo ao soltar. A posição é em porcentagem da mesa, então sobrevive a mudar o tamanho da tela.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.

## Parecidos

- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.
- [Estalo](software-estalo.md): desenvolvimento de software. Partículas se juntam em sistema, foguete e aperto de mão.
- [Decalque](tatuagem-decalque.md): tatuagem colorida. Adesivos fogem do cursor na abertura e depois viram fotos para arrastar e montar a cartela.
- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
