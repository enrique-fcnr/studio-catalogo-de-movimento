# Chiado

Gravadora. Página, marca inventada para estudo de design.

O disco gira e toca de verdade. Letreiro de traço grosso, com clima de selo pequeno.

- Página viva: https://studio.enriquefernandes.com/modelos/gravadora-chiado.html
- Código: `modelos/gravadora-chiado.html`
- English: `fichas/en/gravadora-chiado.md`

## Cores

- fundo: `#f0e6cf`
- texto: `#1c2b22`
- marca: `#8c2f39`
- detalhe: `#e0a030`
- superfície: `#e0d8c2`

## Letra

Títulos: EB Garamond 700, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Abertura que vira cartão.** A cena cheia encolhe até virar um cartão com a frase seguinte. "Gravado em fita, ouvido em casa" Efeito: 05 Hero que encolhe e vira cartão.
2. **Vitrola que toca.** O disco gira e o som é gerado na hora, com ondas de verdade. "Ponha a agulha" Efeito: 66 Vitrola que toca.
3. **Grade de produtos.** Produtos em grade, com tamanhos ou detalhe ao passar o mouse. "Doze meses, doze discos"
4. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
5. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Do porão à prensa" Efeito: 10 Linha que se desenha e guia.
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Vire o disco" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **05 Hero que encolhe e vira cartão** (`efeitos/05-hero-encolhe.html`): A foto cheia encolhe até o tamanho exato do cartão do meio, e os vizinhos entram dos lados com um pequeno atraso.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **66 Vitrola que toca** (`efeitos/66-vitrola.html`): Clicar baixa o braço, o disco ganha velocidade aos poucos e uma melodia curta é tocada com osciladores da Web Audio, sem arquivo. O volume de cada nota mexe as barras. Aqui você liga o seu áudio.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Alambique](cachaca-alambique.md): cachaçaria. Uma linha desce como gota, da cana ao barril, e liga as etapas.
- [Dalva](cantora-dalva.md): página de cantora. Céu, letreiro de traço e uma vitrola que toca o disco novo.
- [Canal](sites-canal.md): criação de sites. Uma TV antiga troca de canal e mostra um site em cada um.
- [Veredito](advogado-veredito.md): advocacia de tribunal. Folhas em branco e uma palavra de cada vez, como num julgamento.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
