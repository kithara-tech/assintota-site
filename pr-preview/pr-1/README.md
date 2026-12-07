# Assíntota · site

**Otimização, dados e software para a indústria — do modelo ao chão de fábrica.**

**Painel: <https://kithara-tech.github.io/assintota-site/>** — atualiza sozinho a
cada push na `main`.

Parte pública da Assíntota: a identidade visual e os materiais que podem
circular. Repositório e site são abertos.

| Arquivo | Para quê |
|---|---|
| [`DESIGN.md`](DESIGN.md) | **Identidade visual**: conceito, cores, tipografia, logo, aplicações |
| [`marca/`](marca/) | Logos em SVG e tokens de cor e fonte (`tokens.css`, `tokens.json`) |
| [`artefatos/`](artefatos/) | Identidade (v0.2 vigente e explorações), deck de topo de funil, funil high ticket |
| [`app/`](app/) | O painel: artefatos, mapa de arquivos e identidade |
| [`MAPA.md`](MAPA.md) | Mapa de todos os arquivos (gerado) |

## Usar a marca

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="https://kithara-tech.github.io/assintota-site/marca/tokens.css">
```

Depois é usar `var(--c1)`, `var(--papel)`, `var(--f-texto)` etc. Regras de uso
no [`DESIGN.md`](DESIGN.md).

## Como este repositório é mantido

O conteúdo vem do repositório interno (privado) da Assíntota, por um script que
copia só o que está numa lista de itens públicos. **Não edite os artefatos
aqui**: a próxima exportação sobrescreve. Ver [`CLAUDE.md`](CLAUDE.md).

Rodar localmente: `python3 -m http.server 8000` e abrir http://localhost:8000/app/.

## Deploy

[`pages.yml`](.github/workflows/pages.yml): a cada push na `main`, confere o
mapa e publica `app/`, `dados/`, `artefatos/`, `marca/` e os `.md` na branch
`gh-pages`, que o GitHub Pages serve.
