# Rasante

Drones. Página, marca inventada para estudo de design.

O drone decola da duna e se abre em partes no caminho.

- Página viva: https://studio.enriquefernandes.com/modelos/drone-rasante.html
- Código: `modelos/drone-rasante.html`
- English: `fichas/en/drone-rasante.md`

## Cores

- fundo: `#efe4cf`
- texto: `#22201d`
- marca: `#d9702a`
- detalhe: `#2f8f8a`
- superfície: `#e0d5c2`

## Letra

Títulos: Archivo larga, peso 800, corpo: DM Sans, cantos de 10px.

## Seções, em ordem

1. **Entrar pela letra.** A câmera entra por dentro de uma letra do nome e sai na cena. "VOE" Efeito: 04 Atravessar a letra.
2. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "Uma bateria, um dia inteiro" Efeito: 57 Um dia em horários.
3. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Quatro partes, quatro parafusos" Efeito: 11 Produto que se abre em camadas.
4. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Até onde ele vai?" Efeito: 29 Régua com embalo.
5. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Três jeitos de filmar" Efeito: 30 Faixa de fotos que abre.
6. **Chamada com quadro.** Chamada grande ao lado de uma cena. "Pronto para decolar"

## Efeitos

- **04 Atravessar a letra** (`efeitos/04-letra-janela.html`): Uma camada clara com texto preto em mix-blend-mode screen deixa a foto aparecer só nas letras. Aumentar a camada a partir do miolo de uma letra faz a câmera passar por ela.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.

## Parecidos

- [Ponteiro](relogio-ponteiro.md): relógios de pulso. Atravessa-se a letra para entrar no céu, e cada hora troca a luz da página.
- [Bancada](cozinhas-bancada.md): cozinhas planejadas. O croqui vira cozinha pronta ao arrastar a linha.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.
- [Colheita](financas-colheita.md): investimentos simples. Uma régua mostra quanto a economia de cada mês rende até a colheita.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
