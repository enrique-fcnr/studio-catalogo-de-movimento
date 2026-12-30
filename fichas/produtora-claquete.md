# Claquete

Produtora de vídeo. Página, marca inventada para estudo de design.

A tela é o set: contagem de filme, claquete e cenas que se sucedem sem corte.

- Página viva: https://studio.enriquefernandes.com/modelos/produtora-claquete.html
- Código: `modelos/produtora-claquete.html`
- English: `fichas/en/produtora-claquete.md`

## Cores

- fundo: `#f2ecdf`
- texto: `#111010`
- marca: `#e8462a`
- detalhe: `#f0b429`
- superfície: `#e1dccf`

## Letra

Títulos: Archivo peso 900, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Carregamento que vira abertura.** A contagem de 0 a 100 abre a cena e já entrega o título. "Silêncio no set" Efeito: 52 Carregamento que vira abertura.
2. **Voo contínuo por cenas.** A câmera avança de uma cena para a outra sem corte, com uma frase por parada. Efeito: 02 Vídeo preso à rolagem, com capítulos.
3. **Lista grande com imagem.** Nomes enormes; a imagem segue o cursor. "Filmes" Efeito: 23 Lista grande com foto no cursor.
4. **Rolagem para o lado.** A rolagem vertical anda na horizontal, com barra de avanço. "Do roteiro à sala" Efeito: 07 Rolagem para o lado.
5. **Baralho para arrastar.** Depoimentos em pilha, que saem com o dedo. "Na ficha técnica" Efeito: 32 Baralho para arrastar.
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Corta. Valeu" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **02 Vídeo preso à rolagem, com capítulos** (`efeitos/02-video-na-rolagem.html`): A rolagem escolhe o quadro de uma sequência de imagens desenhada em canvas. As frases entram e saem em trechos fixos do percurso.
- **07 Rolagem para o lado** (`efeitos/07-rolagem-lateral.html`): A seção tem a altura da distância lateral, então 1 px de rolagem anda 1 px para o lado. As fotos andam um pouco mais devagar que os painéis.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **32 Baralho para arrastar** (`efeitos/32-baralho.html`): O cartão da frente segue o dedo e gira um pouco. Jogado longe ou rápido, dá a volta e entra atrás da pilha; os outros avançam uma posição.
- **52 Carregamento que vira abertura** (`efeitos/52-carregamento-vira-abertura.html`): O contador segue as imagens de verdade (Promise por imagem) e nunca fica mais de 2,5 s na tela. No fim, a barra cresce em altura e vira a própria foto de abertura; o número sai e o título entra.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Nascente](pousada-nascente.md): hospedagem na mata. Um voo só: sai do quarto, passa a piscina e sobe até a mata.
- [Restinga](lancamento-restinga.md): lançamento na praia. A câmera vai do mar até o quarto sem cortes, e a lista de plantas mostra cada imagem no cursor.
- [Estouro](agencia-estouro.md): agência de eventos. Uma contagem até cem abre o palco, e adesivos de festa fogem do cursor.
- [Dalva](cantora-dalva.md): página de cantora. Céu, letreiro de traço e uma vitrola que toca o disco novo.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
