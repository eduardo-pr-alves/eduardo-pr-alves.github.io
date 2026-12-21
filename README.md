# Eduardo Ribeiro

Site pessoal e blog de Eduardo Pereira Ribeiro Alves, publicado em
<https://eduardo-pr-alves.github.io/>. Visual moderno com banner, barra lateral, posts em cartões e modo escuro automático.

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
imagem: /img/posts/minha-capa.jpg   # opcional: capa na página inicial
---

Texto em Markdown. A página inicial mostra o começo do texto como resumo e usa a primeira
imagem do post como capa (ou a de `imagem`; `sem_capa: true` desliga).
```

Imagens dos posts ficam em `img/posts/`; as fotos do álbum, em `img/fotos/` (qualquer imagem
colocada lá aparece em `/fotos/`).

## Estrutura

```
_config.yml           título, subtítulo, paginação e endereços
_layouts/             default (banner, barra lateral e rodapé), post e pagina
_includes/            barra lateral, capa, selo de categoria, data, tempo de leitura, redes sociais
_data/pt.yml          nomes dos meses em português
_posts/               as postagens
index.html            página inicial (10 posts por página)
arquivo.html          arquivo por ano e por assunto
sobre.html            página "Sobre"
fotos.html            álbum de fotos
css/site.css          o visual (tema claro e escuro)
arquivos/             currículo em PDF
sw.js                 remove o service worker do site antigo (Treino Semanal)
```

## Ver no computador

```bash
bundle install
bundle exec jekyll serve
```

e abra <http://localhost:4000>.
