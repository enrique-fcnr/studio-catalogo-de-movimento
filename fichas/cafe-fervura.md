# Fervura

Cafeteria. Página, marca inventada para estudo de design.

A persiana sobe, o café aparece e uma TV antiga mostra os canais da casa.

- Página viva: https://studio.enriquefernandes.com/modelos/cafe-fervura.html
- Código: `modelos/cafe-fervura.html`
- English: `fichas/en/cafe-fervura.md`

## Cores

- fundo: `#241712`
- texto: `#f7e9d7`
- marca: `#e2622e`
- detalhe: `#d9b48a`
- superfície: `#342721`

## Letra

Títulos: Archivo condensada, peso 900, caixa-alta, corpo: DM Sans, cantos de 8px.

## Seções, em ordem

1. **Persiana que abre.** Lâminas de cor se recolhem uma a uma e mostram a cena. "Água a 94 graus" Efeito: 53 Persiana que troca a cena.
2. **Esteira de palavras.** Faixas de texto correm e inclinam com a rolagem. Efeito: 35 Esteiras que sentem a rolagem.
3. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Quatro jeitos de ferver" Efeito: 09 Cena presa com etapas.
4. **Televisão com canais.** A lista troca o canal de uma TV desenhada, com chuvisco na troca. "Canais da casa" Efeito: 55 Televisão que troca de canal.
5. **Nome que troca o retrato.** Passar pelo nome troca o retrato com um corte. "Quem ferve" Efeito: 23 Lista grande com foto no cursor.
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Está pronto" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **35 Esteiras que sentem a rolagem** (`efeitos/35-esteiras.html`): Duas faixas andam sozinhas em sentidos opostos. A velocidade da rolagem acelera, inverte e inclina um pouco. Para sob o cursor e para quem pede menos movimento.
- **53 Persiana que troca a cena** (`efeitos/53-persiana.html`): Doze lâminas mostram pedaços da imagem nova com background-position. Elas giram no eixo Y com atraso em escada; a imagem de baixo só troca quando a última fecha.
- **55 Televisão que troca de canal** (`efeitos/55-televisao.html`): Entre um canal e outro, 260 ms de chuvisco em canvas pequeno, ampliado sem suavizar. As linhas da tela são um degradê repetido e a curva do vidro vem de border-radius em porcentagem.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Canal](sites-canal.md): criação de sites. Uma TV antiga troca de canal e mostra um site em cada um.
- [Compasso](danca-compasso.md): escola de dança. Palavras que giram, grade de aulas por dia e um palco que acende.
- [Navalha](barbearia-navalha.md): barbearia. O nome se parte em dois, a ferramenta aparece no corte e um papel rasgado separa as seções.
- [Coado](cafeteria-coado.md): cafeteria. O dia passa em quatro xícaras e cada hora pinta a tela de uma cor.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
