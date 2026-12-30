# Instruções para agentes de IA

[English](AGENTS.en.md)

Este catálogo existe para você criar sites melhores. Ele tem 69 efeitos com código pronto e 169 modelos de marcas inventadas (98 páginas, 61 componentes, 10 vídeos), cada um com uma ficha curta de texto. Tudo foi feito do zero e existe em português e inglês.

Endereço: https://studio.enriquefernandes.com/ (os caminhos abaixo valem tanto na web quanto na pasta do projeto).

## Caminho rápido

1. **Entenda o assunto.** O que a página precisa conseguir e que material existe de verdade: fotos, textos, números, logo. Se faltar algo essencial, pergunte.
2. **Ache de 2 a 4 modelos próximos.**
   - Com terminal: `node busca.cjs padaria`, `node busca.cjs --efeito 57`, `node busca.cjs --areas`.
   - Só com a web: leia `llms.txt` (lista de tudo, em inglês) ou `dados/catalogo.json` (dados completos).
3. **Leia só as fichas deles**, em `fichas/<nome>.md`: cores, letra, seções em ordem, efeitos e parecidos. São curtas; as páginas inteiras são longas.
4. **Escreva a ideia em uma frase e a sequência de seções** antes do código. A página típica daqui tem de 5 a 7 seções.
5. **Escolha um efeito forte**, ligado ao assunto. Os outros ficam discretos.
6. **Abra só os arquivos dos efeitos escolhidos**, em `efeitos/NN-nome.html`. A primeira linha diz quando usar (`q`) e como funciona (`c`).
7. **Adapte** e confira a lista do fim desta página.

Receitas por tipo de site, tempos de animação e regras estão em `GUIA.md`.

## O que pode e o que não pode

- Pode reaproveitar ideia, sequência, efeito e técnica.
- Não leve para o site da pessoa o nome, o texto, os números e os preços dos modelos: são inventados.
- Não use os bonecos e a assinatura de Enrique (pastas `avatares` e `marca`): são a imagem dele.
- Números, depoimentos, clientes e endereços só com dado real. Sem o dado, deixe a seção de fora ou marque como exemplo.
- Não copie um modelo inteiro. Duas marcas com a mesma página deixam as duas esquecíveis.

## Juntar efeitos numa página

- As funções `lim`, `mix`, `faixa`, `suave`, `$`, `$$`, `calmo`, `cena` e `aoVer` se repetem em todo arquivo. Na página final, ficam uma vez só.
- Os exemplos usam seletores curtos (`h1`, `.c`, `#s`). Prefixe por seção para um não estragar o outro.
- `foto(n)` é imagem de mentira: troque por `url("...")` com arquivo do projeto.
- Em React ou Next.js: componente de cliente, código dentro de `useEffect`, `ref` no lugar de `$('#s')`, e no retorno desfaça laços e eventos.
- `position: sticky` não funciona dentro de pai com `overflow: hidden`; use `overflow: clip`.
- Pausar canvas e WebGL fora da tela, com `IntersectionObserver`.

## Antes de entregar

- Nada cobre texto em nenhum momento da rolagem. Olhe capturas do começo, do meio e do fim.
- Sem sobra lateral a 360 px. Toque com pelo menos 44 px. Foco visível.
- Contraste legível em todas as fases da cena, não só na primeira.
- "Menos movimento" (`prefers-reduced-motion`) mostra tudo parado e completo.
- O que depende do cursor tem alternativa por toque.
- Console sem erros.

## Mapa

| Caminho | O que é |
| --- | --- |
| `llms.txt` | lista de efeitos e modelos, com links |
| `dados/catalogo.json` | efeitos, módulos de seção e modelos, com pares [português, inglês] |
| `fichas/`, `fichas/en/` | uma ficha por modelo |
| `efeitos/`, `efeitos/en/` | um efeito completo por arquivo |
| `modelos/`, `modelos/en/` | páginas vivas; usam `modelos/base` e `modelos/arte` |
| `modelos/fonte/` | código que gera as páginas: seções, cenas, objetos e textos |
| `GUIA.md` | receitas, tempos e regras |
| `skill/efeitos-site/` | o catálogo como skill do Claude |

## Acrescentar

- **Efeito:** crie `efeitos/70-nome.html` e `efeitos/en/70-nome.html` com a linha `<!--efeito {...}-->` (copie de outro arquivo), salve `miniaturas/70.webp` e `miniaturas/en/70.webp` e rode `node monta.cjs`.
- **Modelo:** acrescente um item em `modelos/fonte/marcas/` ou `modelos/fonte/pecas/`, com textos no formato `português~inglês`, e rode `node monta.cjs tudo`.
