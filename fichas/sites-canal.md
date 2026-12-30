# Canal

Criação de sites. Página, marca inventada para estudo de design.

Uma TV antiga troca de canal e mostra um site em cada um.

- Página viva: https://studio.enriquefernandes.com/modelos/sites-canal.html
- Código: `modelos/sites-canal.html`
- English: `fichas/en/sites-canal.md`

## Cores

- fundo: `#f5e9d4`
- texto: `#1a1410`
- marca: `#d7261e`
- detalhe: `#1f6f8b`
- superfície: `#e5d9c5`

## Letra

Títulos: Archivo larga, peso 900, caixa-alta, corpo: DM Sans, cantos de 10px.

## Seções, em ordem

1. **Televisão com canais.** A lista troca o canal de uma TV desenhada, com chuvisco na troca. "Troque de canal, não de site" Efeito: 55 Televisão que troca de canal.
2. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
3. **Cursor que revela.** Um círculo segue o cursor e mostra a outra versão da cena e do texto. "Antes: parado" Efeito: 22 Cursor que revela a outra versão.
4. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Programação" Efeito: 09 Cena presa com etapas.
5. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Grade de preços"
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Fique ligado" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **22 Cursor que revela a outra versão** (`efeitos/22-cursor-revela.html`): O cursor pinta uma máscara em canvas que vai sumindo sozinha. A segunda imagem só aparece onde a máscara está. As bolhas de tamanhos diferentes dão a borda de tinta.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **55 Televisão que troca de canal** (`efeitos/55-televisao.html`): Entre um canal e outro, 260 ms de chuvisco em canvas pequeno, ampliado sem suavizar. As linhas da tela são um degradê repetido e a curva do vidro vem de border-radius em porcentagem.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Fervura](cafe-fervura.md): cafeteria. A persiana sobe, o café aparece e uma TV antiga mostra os canais da casa.
- [Chiado](gravadora-chiado.md): gravadora. O disco gira e toca de verdade. Letreiro de traço grosso, com clima de selo pequeno.
- [Nino](portfolio-nino.md): portfólio de personagens. O boneco acompanha o cursor, fala com você e troca de profissão a cada projeto.
- [Arara](streetwear-arara.md): moda de rua. Peças correm no meio das palavras e a vitrine para em uma de cada vez.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
