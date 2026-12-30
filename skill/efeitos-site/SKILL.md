---
name: efeitos-site
description: Biblioteca de Enrique Fernandes para criar sites imersivos e atuais, com 69 efeitos com código, 169 modelos de marcas inventadas (cada um com ficha curta de cores, letra, seções e efeitos) e o que há de mais novo na web (animação na rolagem em CSS, View Transitions, WebGPU) com suporte conferido. Use sempre que a pessoa for criar, planejar, redesenhar ou animar um site, landing page, portfólio, hero, rodapé ou seção, em HTML puro, React, Next.js ou outro, mesmo que não cite a skill. Exemplos de pedido - "faz uma landing page para...", "deixa esse site mais moderno", "quero animação na rolagem", "algo como os sites premiados", "referência de site para dentista", "texto que acende", "nome gigante no rodapé", "vídeo preso ao scroll", "cartões que empilham", "partículas", "site em 3D", "usa o catálogo", "website inspiration", "build me a landing page", "scroll animation". Não é para vídeo renderizado, apresentação, painel de dados interno nem correção de bug sem mudança visual.
---

# Efeitos de site

Catálogo próprio, feito do zero: 69 efeitos com código e 169 modelos de marcas inventadas. Serve para um site novo já começar com sequência de seções e movimento escolhidos com critério, em vez de sair com cara de modelo genérico.

`<base>` abaixo é a pasta desta skill, mostrada quando ela carrega. Tudo existe em português e inglês; use o idioma da pessoa.

| Caminho | O que é |
| --- | --- |
| `<base>/scripts/busca.cjs` | busca nos modelos e nos efeitos |
| `<base>/catalogo/fichas/<nome>.md` | ficha curta de cada modelo (`fichas/en/` em inglês) |
| `<base>/catalogo/efeitos/NN-*.html` | um efeito completo por arquivo (`efeitos/en/` em inglês) |
| `<base>/catalogo/modelos/<nome>.html` | a página inteira do modelo; longa, abra só se precisar do código de uma seção |
| https://studio.enriquefernandes.com | o catálogo visual, para a pessoa ver e escolher |

## Como trabalhar

Site novo ou redesenho: leia antes `<base>/referencias/imersivo.md` (recursos atuais, suporte e metas) e rode `node "<base>/scripts/novidades.cjs"`.

1. **Entenda o assunto.** O que a página precisa conseguir (vender, agendar, mostrar trabalho) e que material existe de verdade: fotos, vídeo, textos, números.
2. **Ache de 2 a 4 modelos** da área ou do clima e leia as fichas deles. São fonte de ideia, não para copiar.
   ```
   node "<base>/scripts/busca.cjs" padaria
   node "<base>/scripts/busca.cjs" serifa mapa --tipo pagina --max 5
   node "<base>/scripts/busca.cjs" --efeito 57
   node "<base>/scripts/busca.cjs" --efeitos rolagem
   node "<base>/scripts/busca.cjs" --areas
   ```
   Com `--en`, busca e responde em inglês.
3. **Escreva a ideia em uma frase e a sequência de seções**, com o efeito (ou nenhum) ao lado de cada uma. A página típica tem 6 seções.
4. **Escolha um efeito forte**, o que combina com o assunto e ficará na memória. Os outros ficam discretos: quando tudo se mexe, nada se destaca, e o celular sofre.
5. **Leia só os arquivos dos efeitos escolhidos** e adapte. Troque textos, cores, letras e imagens para o projeto; o visual dos exemplos é só demonstração.
6. **Confira** em tela grande e no celular, com teclado e com "menos movimento" ligado, e olhe o console.

Se a pessoa já tem identidade visual ou preferências, elas valem mais que qualquer sugestão daqui.

## Efeitos

§EFEITOS§
## Sequências que funcionam

Pontos de partida. Mude conforme o material que existe.

- **Produto físico** (bebida, café, cosmético): 18 abertura, 01 promessa, 08 produto acompanha, 11 do que é feito, 35 sabores, 16 fim
- **Software**: 12 abertura, 33 produto funcionando, 09 como começa, 59 dúvidas em conversa, 27 cadastro, 16 fim
- **Estúdio, portfólio**: 47 abertura, 17 quem é, 23 todos os trabalhos, 06 destaques, 56 bastidores, 37 fim
- **Restaurante, café**: 03 da rua para dentro, 57 um dia na casa, 31 pratos, 14 salão, 28 reserva, 16 fim
- **Imóvel, hotel, arquitetura**: 02 chegada, 14 cena com texto, 30 ambientes, 15 antes e depois, 28 visita
- **Escritório, clínica, serviço**: 17 abertura, 09 atendimento, 10 caminho do cliente, 32 depoimentos, 29 simulação, 27 contato
- **Evento, música**: 52 abertura, 50 atrações, 20 horários, 66 ouvir antes, 65 ingresso, 43 fim

## Levar o código para um projeto

Cada arquivo roda sozinho. Ao juntar vários numa página, ou ao levar para React, resolva isto:

- **Base comum uma vez só.** `lim`, `mix`, `faixa`, `suave`, `$`, `$$`, `calmo`, `cena` e `aoVer` se repetem em todo arquivo. Num projeto, viram um módulo importado; repetidas na mesma página dão erro de variável já declarada.
- **CSS com escopo.** Os exemplos usam seletores curtos (`h1`, `.c`, `.f`, `#s`, `body`). Prefixe por seção ou use CSS Modules, senão um efeito estraga o outro.
- **Limpeza em React e Next.js.** Os laços de `requestAnimationFrame` e os `addEventListener` nunca param sozinhos. Coloque o efeito num componente de cliente, dentro de `useEffect`, com `ref` no lugar de `$('#s')`, e desfaça tudo no retorno. Sem isso, cada troca de rota deixa um laço rodando.
- **Pausar fora da tela.** Em canvas e WebGL, use `IntersectionObserver` para parar o laço quando a seção não aparece.
- **Pai sem `overflow: hidden`.** `position: sticky` deixa de funcionar; use `overflow: clip`.
- **`foto(n)` é imagem de mentira.** Troque por `url("...")` com arquivo do projeto em WebP ou AVIF.
- **Vídeo na rolagem (02).** Extraia 90 a 150 quadros com FFmpeg (comando no próprio arquivo), mostre o primeiro logo e baixe o resto depois.

Só o 46 usa biblioteca (three.js). GSAP com ScrollTrigger compensa quando muitas cenas presas se encadeiam; three.js, quando existe um modelo 3D de verdade. Se o projeto já usa uma dessas, siga o que ele usa.

## Ritmo

Pontos de partida. A maior parte dos movimentos fica entre 0,3 e 0,9 s.

- Texto que sai do desfoque: 1,8 s por frase, 3 a 4 palavras por vez
- Troca de página: 0,35 s para cobrir, 0,35 s para abrir
- Foto que cresce: 0,8 s, com o texto só no fim
- Números que rolam: 0,6 s por coluna, 0,13 s entre linhas
- Rolagem macia: a cada quadro, `valor += (alvo - valor) * 0.14`

## Cuidados

- Nada passa na frente do texto em nenhum momento da rolagem. Olhe capturas do começo, do meio e do fim.
- Anime `transform`, `opacity` e `clip-path`. Largura, altura e sombra animadas travam no celular.
- Respeite `prefers-reduced-motion`. Os exemplos já tratam; mantenha ao adaptar.
- Frase quebrada em letras leva `aria-label` ou um trecho `so-leitor` com o texto inteiro, para o leitor de tela não soletrar.
- Números, depoimentos, clientes e mapas só com dado real. Sem o dado, deixe a seção de fora ou marque como exemplo.
- Nomes, textos e preços dos modelos são inventados: não vão para o site da pessoa. Não copie um modelo inteiro.

## Acrescentar um efeito

Quando um projeto gerar um efeito bom e reaproveitável, ofereça guardar. O projeto do catálogo é https://github.com/enrique-fcnr/studio-catalogo-de-movimento, e o passo a passo está no fim do `AGENTS.md` de lá.
