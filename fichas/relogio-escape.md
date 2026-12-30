# Escape

Relojoaria. Página, marca inventada para estudo de design.

Preto absoluto. O relógio se abre em camadas e cada peça diz seu nome.

- Página viva: https://studio.enriquefernandes.com/modelos/relogio-escape.html
- Código: `modelos/relogio-escape.html`
- English: `fichas/en/relogio-escape.md`

## Cores

- fundo: `#050506`
- texto: `#efece6`
- marca: `#c8a26a`
- detalhe: `#4a5a78`
- superfície: `#171617`

## Letra

Títulos: Archivo fina, peso 280, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Cartaz dividido.** Texto de um lado, imagem do outro, com três dados curtos. "O tempo faz barulho"
2. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Quatro andares em nove milímetros" Efeito: 11 Produto que se abre em camadas.
3. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
4. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Três mostradores" Efeito: 18 Nome atrás do produto, com troca de sabor.
5. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
6. **Pedido de contato.** Formulário curto, com envio por botão ou por arraste. "Entre na fila" Efeito: 27 Botão que conta o envio, 28 Arraste para confirmar.
7. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **27 Botão que conta o envio** (`efeitos/27-botao-que-conta.html`): Quatro estados no mesmo botão: pronto, esperando, certo e erro. A largura muda por medida real. Confete só no certo; no erro ele treme e pede de novo.
- **28 Arraste para confirmar** (`efeitos/28-arraste-para-confirmar.html`): O puxador estica e come o rótulo. Solto antes de 85%, volta com mola; depois disso, estala na ponta e confirma. Enter e setas fazem o mesmo.

## Parecidos

- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Alambique](cachaca-alambique.md): cachaçaria. Uma linha desce como gota, da cana ao barril, e liga as etapas.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.
- [Subsolo](perfume-subsolo.md): perfumaria. A página desce pela terra seguindo uma raiz até o frasco.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
