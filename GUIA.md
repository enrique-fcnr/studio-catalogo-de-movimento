# Guia: movimento em sites modernos

[English](GUIA.en.md)

O que aprendi montando 69 efeitos e 169 modelos. Serve para começar um site novo sem partir do zero, com ou sem agente de IA. Instruções para agentes: [AGENTS.md](AGENTS.md).

## Como montar um site novo

1. **Ache referências.** Procure no catálogo por área, cor ou efeito (`node busca.cjs padaria`).
2. **Escreva a ideia em uma frase.** "A página é um dia inteiro na padaria." Se não couber em uma frase, há ideias demais.
3. **Defina a sequência de seções** antes do código. Aqui, a página típica tem 6.
4. **Escolha um efeito forte**, que tenha a ver com o assunto. O resto fica discreto.
5. **Copie o efeito** e troque `foto(n)` pelas imagens reais.
6. **Confira** no celular, com o teclado e com "menos movimento" ligado.

## Receitas

| Tipo de site | Sequência de efeitos |
| --- | --- |
| Produto físico | 18 nome atrás do produto → 01 texto que acende → 08 objeto que atravessa → 11 camadas → 35 esteiras → 16 nome no rodapé |
| Software | 12 painel atrás do morro → 33 interface funcionando → 09 cena com etapas → 59 perguntas em conversa → 27 botão que conta → 16 nome no rodapé |
| Estúdio, portfólio | 47 página montada ao vivo → 17 texto do desfoque → 23 lista com foto → 06 cartões que empilham → 56 fotos soltas → 37 nome em pontos |
| Restaurante, café | 03 janela que cresce → 57 um dia em horários → 31 leque → 14 mesma cena atrás → 28 arraste para confirmar → 16 nome no rodapé |
| Imóvel, hotel, arquitetura | 02 vídeo na rolagem → 14 mesma cena atrás → 30 faixa de fotos → 15 antes e depois → 28 arraste para confirmar |
| Escritório, clínica | 17 texto do desfoque → 09 cena com etapas → 10 linha que guia → 32 baralho → 29 régua → 27 botão que conta |
| Evento, música | 52 carregamento que vira abertura → 50 roda de cartões → 20 letreiro → 66 vitrola → 65 cupom → 43 peças que caem |

## O que mais aparece nos modelos

| Efeito | Em quantos dos 169 |
| --- | --- |
| 16 Rodapé com o nome gigante | 62 |
| 33 Interface do produto funcionando | 30 |
| 21 Números que rolam | 26 |
| 12 Painel que nasce atrás do morro | 25 |
| 27 Botão que conta o envio | 25 |
| 09 Cena presa com etapas | 24 |
| 17 Texto que sai do desfoque | 24 |
| 18 Nome atrás do produto | 21 |

## Tempos

Pontos de partida. A maior parte dos movimentos fica entre 0,3 e 0,9 s.

| Movimento | Tempo |
| --- | --- |
| Texto que sai do desfoque | 1,8 s por frase, 3 a 4 palavras por vez |
| Troca em quadrados | 0,35 s cobrindo, 0,35 s abrindo |
| Foto que cresce até a tela | 0,8 s; texto só no fim |
| Números que rolam | 0,6 s por coluna, 0,13 s entre linhas |
| Barra da lista | entra em 0,12 s, sai em 0,7 s |
| Tinta que troca a foto | 0,4 s saindo, 0,4 s entrando |
| Letras em ordem sorteada | 0,9 s a frase |
| Tema dia e noite | 0,25 s na cor |

Rolagem macia: a cada quadro, `valor += (alvo - valor) * 0.14`.

## Regras

- Animar só `transform`, `opacity` e `clip-path`.
- Um efeito pesado (canvas, WebGL ou cena presa) a cada duas seções, no máximo.
- Nada passa na frente do texto. Se o objeto se move, o texto fica fora do caminho dele.
- Sem cursor (celular), o que revela no mouse vira toque ou acontece sozinho.
- Frase quebrada em letras leva o texto inteiro num trecho só para leitor de tela (`so-leitor`).
- Números, depoimentos e mapas de alcance só com dado verdadeiro.
- Vídeo na rolagem: 90 a 150 quadros em WebP; mostrar o primeiro antes de baixar o resto.

## Quando usar biblioteca

Só o efeito 46 carrega uma (three.js). GSAP com ScrollTrigger compensa quando muitas cenas presas se encadeiam; three.js, quando existe um modelo 3D de verdade (`.glb`); Lenis, quando a cena pede rolagem macia na página toda.

## Limites

- O vidro que entorta o fundo (41) só entorta no Chrome e no Edge; nos outros vira vidro fosco.
- A cena na rolagem só com CSS (44) mostra o estado final em navegador sem suporte.
- Os modelos são estudos de design: marcas, preços, números e depoimentos são inventados.
