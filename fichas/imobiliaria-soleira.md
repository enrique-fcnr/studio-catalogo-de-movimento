# Soleira

Imobiliária de bairro. Página, marca inventada para estudo de design.

Cada imóvel é uma porta: abra, entre e veja a rua do lado de dentro.

- Página viva: https://studio.enriquefernandes.com/modelos/imobiliaria-soleira.html
- Código: `modelos/imobiliaria-soleira.html`
- English: `fichas/en/imobiliaria-soleira.md`

## Cores

- fundo: `#eef0ea`
- texto: `#1f2a24`
- marca: `#e2673f`
- detalhe: `#4a7c6a`
- superfície: `#dee1db`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 22px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "Entre sem tocar a campainha" Efeito: 03 Janela que cresce até a tela inteira.
2. **Cartões em leque.** Os cartões abrem como baralho e o escolhido sobe. "Portas abertas esta semana" Efeito: 31 Cartões em leque.
3. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quanto cabe no seu mês?" Efeito: 29 Régua com embalo.
4. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "O bairro numa terça" Efeito: 57 Um dia em horários.
5. **Perguntas que abrem.** Uma resposta por vez. "Letra grande"
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Limpe os pés e entre" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **31 Cartões em leque** (`efeitos/31-leque.html`): Os cartões giram em torno de um ponto bem abaixo da tela. O que está sob o cursor sobe e os vizinhos abrem espaço conforme a distância.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.

## Parecidos

- [Viveiro](curso-viveiro.md): curso online. O jardim amanhece, anoitece e guarda uma aula em cada canteiro.
- [Barrica](vinicola-barrica.md): vinícola. A adega se abre em arco e cada mês da uva troca a cor da tela.
- [Colheita](financas-colheita.md): investimentos simples. Uma régua mostra quanto a economia de cada mês rende até a colheita.
- [Girassol](solar-girassol.md): energia solar. A régua mostra a conta encolher e a tela segue o sol da manhã à noite.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
