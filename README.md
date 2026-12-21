# diário do eduardo

Site pessoal e blog de Eduardo Pereira Ribeiro Alves, publicado em
<https://eduardo-pr-alves.github.io/>. O visual imita os diários online do começo dos anos 2000.

As postagens vieram do WordPress de [epribeiro.com.br](https://epribeiro.com.br/) e mantêm os mesmos
endereços (`/2026/10/17/go-e-o-futuro-do-backend/`, por exemplo). Cada post tem um link
"original" para a versão de lá.

Feito com [Jekyll](https://jekyllrb.com/), que o GitHub Pages já roda sozinho: basta enviar os
arquivos para o `main`.

## Escrever um post

Crie `_posts/AAAA-MM-DD-titulo-do-post.md`:

```markdown
---
title: "Título do post"
date: 2026-12-21 20:30:00 -0300
categories: [pensamentos]
tags: [vida, música]
humor: tranquilo           # opcional
musica: Nando Reis - All Star   # opcional
local: São Paulo           # opcional
---

Texto em Markdown. Para mostrar só o começo na página inicial, coloque

<!--more-->

no ponto do corte ("leia mais...").
```

Imagens dos posts ficam em `img/posts/`; as fotos do álbum, em `img/fotos/` (qualquer imagem
colocada lá aparece em `/fotos/`).

## Estrutura

```
_config.yml           título, subtítulo, paginação e endereços
_layouts/             default (moldura), post e pagina
_includes/            lateral (caixas da esquerda), entrada (um post), data por extenso
_data/pt.yml          nomes dos meses e dias em português
_posts/               as postagens
index.html            página inicial (10 entradas por página)
arquivo.html          arquivo por ano, mês, categoria e tag
sobre.html            "info do usuário"
fotos.html            álbum de fotos
css/lj.css            o visual
arquivos/             currículo em PDF
sw.js                 remove o service worker do site antigo (Treino Semanal)
```

## Ver no computador

```bash
bundle install
bundle exec jekyll serve
```

e abra <http://localhost:4000>.
