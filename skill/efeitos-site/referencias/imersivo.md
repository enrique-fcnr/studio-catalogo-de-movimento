# Site imersivo e atual

Leia quando o pedido for um site novo, uma landing page ou um redesenho. Suporte e versões conferidos em 29/12/2026 no webstatus.dev e no npm. Isso muda todo mês: rode `node "<base>/scripts/novidades.cjs"` no começo de cada projeto e confie nele, não nesta página, quando houver diferença.

## O que faz um site parecer imersivo

Uma ideia só, levada até o fim. Escreva-a em uma frase antes do código ("a página é uma descida ao fundo do mar", "a xícara é o relógio do dia"). Depois monte as camadas, nesta ordem:

1. **Mundo.** Uma cena que acompanha a página inteira: 3D, vídeo na rolagem, paisagem ou objeto. Uma tela fixa atrás do conteúdo, com a câmera andando conforme a rolagem, vale mais que cinco cenas soltas.
2. **Tempo.** A rolagem é a linha do tempo: começo quieto, virada, clímax, descanso. Deixe trechos parados, porque sem pausa o clímax não aparece.
3. **Letra.** Título enorme com personalidade, que participa da cena (atrás do objeto, recortado, acendendo).
4. **Passagem.** Nada de corte seco entre páginas: a foto ou o título da lista vira o topo do detalhe.
5. **Toque.** Uma resposta pequena e física ao cursor ou ao dedo.
6. **Som**, só se combinar: desligado no início, com botão visível, sem depender dele para entender.
7. **Entrada.** O texto aparece logo; a cena pesada entra por cima quando estiver pronta, saindo de uma imagem parecida com ela.

## O que usar

Já funciona em Chrome, Edge, Firefox e Safari atuais. Em navegador antigo, a página precisa ficar inteira sem o efeito:

| Recurso | Para quê | Exemplo |
| --- | --- | --- |
| Animação ligada à rolagem em CSS (`view-timeline`, `scroll()`) | cenas presas e entradas sem JavaScript | 44 |
| View Transitions na mesma página e entre páginas | foto que vira página | 45 |
| `sibling-index()` | atraso em cascata sem numerar | 44 |
| Anchor positioning, `popover`, `@starting-style` | balões, menus e entradas nativas | |
| `clip-path: shape()`, `text-box`, `random()` | recorte fluido, alinhamento da letra, variação | |

Parcial: só com `@supports` ou alternativa pronta.

| Recurso | Falta em |
| --- | --- |
| WebGPU | Firefox parcial. O `WebGPURenderer` do three.js passa sozinho para WebGL 2 |
| `corner-shape`, `if()`, `select` estilizado | Firefox |
| Animação disparada pela rolagem, `scroll-state()`, `interpolate-size`, `::scroll-marker` | Firefox e Safari |
| Grid lanes (alvenaria) | só Safari |

## Escolha da base

- **Next.js + React + Tailwind + Vercel**: padrão quando há várias páginas, formulário, dados ou painel.
- **Astro**: site de conteúdo com pouca interação.
- **HTML, CSS e JavaScript puros, ou Vite**: página única.
- **3D**: three.js pelo `three/webgpu` com TSL (46). Em React, React Three Fiber 9 aceita `gl={async p => { const r = new WebGPURenderer(p); await r.init(); return r }}`.
- **GSAP**: linha do tempo longa com muitas cenas presas. Grátis para site de cliente; a licença pede plano pago quando o usuário final paga para usar o produto.
- **Motion**: gestos e entradas em React. **Lenis**: rolagem macia global, só se a cena pedir. **Rive**: personagem com estados.
- **Transição em React 19.3 e Next 16**: `<ViewTransition name="...">` de `react`, com `transitionTypes` no `<Link>`. Leia a página atual da documentação antes de usar.

Prefira o recurso do navegador. Biblioteca entra quando faz algo que ele não faz.

## 3D sem travar

- Carregue o three.js depois do primeiro texto, com `import()`, e só se a cena estiver perto da tela.
- `await renderer.compileAsync(cena, camera)` antes de mostrar. Medido no 46, primeira abertura, sem cache: ruído pronto do TSL (`mx_noise_float`) levou de 4 a 10 s; ondas de seno, cerca de 1,5 s.
- Material com verniz (`clearcoat`) e forma deformada: defina `normalNode` e `clearcoatNormalNode`, senão surge um halo cinza.
- `setPixelRatio` até 2, e 1,5 no celular. Menos vértices no celular. Pare o laço fora da tela.
- Modelo em GLB com meshopt ou Draco, textura em KTX2. Mire em até 3 MB na cena principal.
- Pós-processamento: o `EffectComposer` é do `WebGLRenderer`; com `WebGPURenderer`, use o caminho de nós. O three.js muda a cada versão: consulte o guia de migração.

## Material

Imagem fraca derruba qualquer efeito. Antes de desenhar, pergunte que fotos, vídeos, logo e textos existem. Sem foto, use 3D, tipografia ou ilustração em código, nunca foto genérica passando por real. Se o Blender ou um gerador de imagem, som ou vídeo estiver conectado, pode servir; pergunte antes se gastar créditos.

## Metas antes de entregar

- Texto principal visível em até 2,5 s, com a rede do celular simulada.
- 60 quadros por segundo no computador e rolagem sem engasgo no celular.
- Sem sobra lateral a 360 px; toque com pelo menos 44 px; foco visível; contraste legível em **todas** as fases da cena, não só na primeira.
- "Menos movimento" mostra tudo parado e completo. Sem rede para a biblioteca, a página continua inteira.
- Título, descrição, imagem de compartilhamento e ícone próprios.
- Olhe capturas do começo, do meio e do fim da rolagem. Erro visual não aparece no console.
