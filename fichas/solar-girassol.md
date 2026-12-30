# Girassol

Energia solar. Página, marca inventada para estudo de design.

A régua mostra a conta encolher e a tela segue o sol da manhã à noite.

- Página viva: https://studio.enriquefernandes.com/modelos/solar-girassol.html
- Código: `modelos/solar-girassol.html`
- English: `fichas/en/solar-girassol.md`

## Cores

- fundo: `#fff6d8`
- texto: `#23301a`
- marca: `#f5a800`
- detalhe: `#3d7a3a`
- superfície: `#efe7ca`

## Letra

Títulos: Archivo larga, peso 900, caixa-alta, corpo: DM Sans, cantos de 18px.

## Seções, em ordem

1. **Cartaz dividido.** Texto de um lado, imagem do outro, com três dados curtos. "Seu telhado já trabalha. Pague menos"
2. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quanto vem na conta de luz?" Efeito: 29 Régua com embalo.
3. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Um dia no telhado" Efeito: 57 Um dia em horários.
4. **Cena presa com etapas.** A imagem fica parada e troca junto com o passo ativo. "Do telhado à tomada" Efeito: 09 Cena presa com etapas.
5. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Telhados que já trabalham"
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Amanhã tem sol" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **09 Cena presa com etapas** (`efeitos/09-cena-presa.html`): A seção fica presa. O progresso é dividido pelo número de etapas; a foto nova sobe por cima da antiga com clip-path e a barra embaixo enche.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.

## Parecidos

- [Colheita](financas-colheita.md): investimentos simples. Uma régua mostra quanto a economia de cada mês rende até a colheita.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.
- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.
- [Soleira](imobiliaria-soleira.md): imobiliária de bairro. Cada imóvel é uma porta: abra, entre e veja a rua do lado de dentro.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
