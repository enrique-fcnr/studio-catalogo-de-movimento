# Catálogo de movimento

[English](README.en.md) · [Abrir o site](https://studio.enriquefernandes.com)

69 efeitos de site com código e 169 modelos de marcas inventadas, feitos do zero por [Enrique Fernandes](https://enriquefernandes.com). Servem de inspiração para pessoas e de material de trabalho para agentes de IA, como o Claude.

![Abertura do catálogo](docs/abertura.jpg)

## Por que existe

Site feito com IA costuma sair com a mesma cara: o agente não tem de onde tirar repertório. Este projeto dá esse repertório a ele. Em vez de links e imagens de outros sites, há páginas próprias, código aberto por dentro e fichas curtas que um agente lê em segundos.

A ideia nasceu de uma pesquisa sobre o que os sites modernos têm em comum. Tudo o que está aqui, dos efeitos aos desenhos, foi construído depois, para este catálogo.

## O que tem

| Parte | Conteúdo |
| --- | --- |
| Efeitos | 69, em seis grupos: Rolagem, Texto, Cursor, Interface, Canvas e WebGL, Novidades. Cada um roda ao vivo e diz quando usar e como funciona |
| Modelos | 98 páginas, 61 componentes e 10 vídeos em código, com busca por área, cor e efeito |
| Fichas | um texto por modelo: cores, letra, seções em ordem, efeitos e parecidos |
| Sequências | que efeito usar em cada etapa, para sete tipos de site |
| Ritmo | duração dos movimentos, com barras que andam no tempo real |

Tudo em português e inglês, com uma chave no topo da página.

![Modelos do catálogo](docs/modelos.jpg)

## Usar com um agente de IA

Cole isto no agente:

> Leia https://studio.enriquefernandes.com/AGENTS.md e use o catálogo para criar o site de uma padaria de bairro.

| Para | Arquivo |
| --- | --- |
| Instruções passo a passo | [AGENTS.md](AGENTS.md) |
| Lista de tudo, com links | [llms.txt](llms.txt) |
| Dados completos | [dados/catalogo.json](dados/catalogo.json) |
| Skill do Claude | [efeitos-site.skill](https://studio.enriquefernandes.com/efeitos-site.skill) |
| Receitas, tempos e regras | [GUIA.md](GUIA.md) |

Com o projeto na máquina, há também uma busca:

```
node busca.cjs padaria
node busca.cjs --efeito 57
node busca.cjs --areas
```

## Como abrir na máquina

Baixe a pasta e abra `index.html`. Não precisa instalar nada. Funciona sem internet, exceto o efeito 46, que carrega o three.js.

Endereços diretos: `#efeito-18` abre um efeito, `#modelo-cafeteria-coado` abre um modelo, `?lang=en` abre em inglês.

## Como foi feito

- **HTML, CSS e JavaScript puros.** Sem framework e sem etapa de compilação. Um efeito é um arquivo.
- **Modelos gerados por código.** `modelos/fonte` tem 73 módulos de seção, cenas e objetos desenhados em SVG, regras de contraste de cor e os textos nos dois idiomas. `monta-modelos.cjs` transforma isso em 338 páginas de uns 20 KB cada.
- **Vídeos sem arquivo de vídeo.** São linhas do tempo em CSS, com barra para avançar e voltar.
- **Conferido em navegador de verdade**, com testes automáticos em computador, celular, inglês e "menos movimento": erro de código, sobra lateral e texto coberto.
- **Construído com o Claude Code**, com direção, escolha e revisão minhas.

## Estrutura

```
index.html, pagina.js   página do catálogo
efeitos/                um arquivo completo por efeito (en/ em inglês)
modelos/                páginas dos modelos (en/ em inglês), letras e desenhos
modelos/fonte/          módulos, cenas, objetos e textos que geram as páginas
fichas/                 uma ficha por modelo (en/ em inglês)
dados/                  catálogo em JSON, dicionário e palavras vizinhas da busca
miniaturas/             imagens da grade
avatares/, marca/       personagens, assinatura e ícone
skill/                  fonte da skill do Claude
monta.cjs               gera dados, fichas e llms.txt
```

Depois de mudar um efeito, rode `node monta.cjs`. Depois de mudar `modelos/fonte`, rode `node monta.cjs tudo`. Só precisa do Node.js.

## Direitos

As marcas, os preços, os números e os depoimentos dos modelos são inventados. Os personagens e a assinatura são a minha imagem: não use em outros projetos. As letras são livres (SIL Open Font License): Archivo, DM Sans, EB Garamond e Host Grotesk, com a [licença](modelos/base/letras/LICENCA-OFL.txt) na pasta.
