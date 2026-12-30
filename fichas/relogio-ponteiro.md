# Ponteiro

Relógios de pulso. Página, marca inventada para estudo de design.

Atravessa-se a letra para entrar no céu, e cada hora troca a luz da página.

- Página viva: https://studio.enriquefernandes.com/modelos/relogio-ponteiro.html
- Código: `modelos/relogio-ponteiro.html`
- English: `fichas/en/relogio-ponteiro.md`

## Cores

- fundo: `#e9edf2`
- texto: `#0f1826`
- marca: `#1f5fbf`
- detalhe: `#e0552f`
- superfície: `#d9dde3`

## Letra

Títulos: Archivo estreita, peso 620, corpo: DM Sans, cantos de 18px.

## Seções, em ordem

1. **Entrar pela letra.** A câmera entra por dentro de uma letra do nome e sai na cena. "HOJE" Efeito: 04 Atravessar a letra.
2. **Um dia em horários.** A cada hora mudam a cor da tela, a cena e o relógio. "O mostrador muda com o dia" Efeito: 57 Um dia em horários.
3. **Objeto que se abre.** O objeto se separa em fatias e cada parte ganha legenda. "Poucas peças" Efeito: 11 Produto que se abre em camadas.
4. **Vitrine que troca.** Trocar a versão muda fundo, nome, texto e objeto. "Escolha o seu" Efeito: 18 Nome atrás do produto, com troca de sabor.
5. **Perguntas que abrem.** Uma resposta por vez. "Rápidas"
6. **O fim volta ao começo.** O objeto da abertura reaparece e leva ao topo. "Que horas são?" Efeito: 69 Fim que volta ao começo.

## Efeitos

- **04 Atravessar a letra** (`efeitos/04-letra-janela.html`): Uma camada clara com texto preto em mix-blend-mode screen deixa a foto aparecer só nas letras. Aumentar a camada a partir do miolo de uma letra faz a câmera passar por ela.
- **11 Produto que se abre em camadas** (`efeitos/11-camadas-explodidas.html`): Camadas em CSS 3D se afastam no eixo Z e as legendas entram com uma linha curta, uma por vez. Serve para produto físico e também para arquitetura de software.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **57 Um dia em horários** (`efeitos/57-um-dia-em-horarios.html`): A rolagem é o relógio. O céu mistura quatro cores por horário, o sol e a lua andam em lados opostos do mesmo círculo e o texto é o do horário mais perto.
- **69 Fim que volta ao começo** (`efeitos/69-fim-volta-ao-comeco.html`): A última cena recua até virar um cartão e, no lugar dela, aparece a primeira na mesma escala, que cresce. Quando enche a tela, a rolagem pula para o topo sem que se note, porque os dois quadros são iguais.

## Parecidos

- [Rasante](drone-rasante.md): drones. O drone decola da duna e se abre em partes no caminho.
- [Coado](cafeteria-coado.md): cafeteria. O dia passa em quatro xícaras e cada hora pinta a tela de uma cor.
- [Manso](cervejaria-manso.md): cervejaria. Três cervejas, três cores de tela. A lata troca no centro e cada sabor ganha o próprio lugar.
- [Nevasca](inverno-nevasca.md): roupa de frio. A jaqueta fica na frente do nome e uma régua de frio diz quanto agasalho falta.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
