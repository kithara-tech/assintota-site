# Mapa da Assíntota

Gerado por `scripts/mapa.py` a partir dos `meta.json`, do `links.json` e do
`pendencias.json`. Não edite à mão: rode `python3 scripts/mapa.py`.

| | |
|---|---|
| Artefatos | 8 |
| Links externos | 0 |
| Pendências abertas | 0 |
| Arquivos no repositório | 93 |

## Pastas

| Pasta | O que guarda |
|---|---|
| `artefatos/` | cópia versionada de tudo que foi feito no claude.ai, uma pasta por artefato |
| `marca/` | logo em SVG e tokens de cor e fonte; a fonte da verdade visual |
| `app/` | o painel de gestão (HTML, CSS e JS puros, sem build) |
| `dados/` | gerado pelo scripts/mapa.py; não editar à mão |
| `scripts/` | mapa.py (gera o mapa) e painel.py (serve o app e salva edições) |
| `.github/` | CI (checagens) e CD (deploy do painel no GitHub Pages) |

## Identidade visual

| Artefato | Atualizado | Pasta | Original |
|---|---|---|---|
| **Logos Catenária e Assíntota**<br>Canvas Design que compara o nome Catenária com Assíntota e híbridos (corrente, arco, elos, limite, quanto falta, convergência, vale), Space Grotesk/Sora, cobre e verde-água. Primeiro estudo; origem do símbolo 'Vale'. | 2026-10-25 | [`artefatos/identidade/logos-catenaria/`](artefatos/identidade/logos-catenaria/project/Assintota-Convergencia.dc.html) | [claude.ai](https://claude.ai/artifact/MLkngAke65fxTdAoGefMC4) |
| **Identidade Assíntota**<br>Proposta de identidade 'v1' (rascunho de 25 out 2026, anterior à v0.2): símbolo 'Vale' de curva única em cobre #B4622D sobre grafite/papel, Space Grotesk + IBM Plex Sans/Mono. Direção substituída. | 2026-10-25 | [`artefatos/identidade/identidade-v1-cobre/`](artefatos/identidade/identidade-v1-cobre/index.html) | [claude.ai](https://claude.ai/artifact/FN5iKUJUdxayMVTDRdanHR) |
| **Assíntota — logo**<br>Canvas Design com 12 estudos de logo em 4 rodadas (curva única, ícone, convergência, feixe, fio, linha de base, pontos, tracejado que encurta, régua, degradê), em azul/ciano, cobre e roxo/azul. Exploração. | 2026-10-25 | [`artefatos/identidade/logo/`](artefatos/identidade/logo/project/Base.dc.html) | [claude.ai](https://claude.ai/artifact/VEVdaribedQKMDCZaYJrjE) |
| **Assíntota — direções de logo**<br>Canvas Design com cinco direções de logo (Vale refinado, Hipérbole, Convergência, Cauda do wordmark, Contínuo ao discreto) em DM Sans e roxo #5B2A86 / azul #3A78B5, mais teste de redução do ícone a 48/32/16 px. Exploração. | 2026-10-25 | [`artefatos/identidade/direcoes-de-logo/`](artefatos/identidade/direcoes-de-logo/project/Cauda.dc.html) | [claude.ai](https://claude.ai/artifact/STMrbyksJduwSiXjdikZk2) |
| **Assíntota — Identidade**<br>Canvas Design 'sistema de identidade v0.1' em ameixa #4B1C46 + lavanda #9D8FDB: conceito, logo e variações, cor e tipografia, cartões, banner LinkedIn, post, slides, site e capa de proposta A4. Base que a v0.2 recoloriu. | 2026-10-25 | [`artefatos/identidade/identidade-design/`](artefatos/identidade/identidade-design/project/Cartoes.dc.html) | [claude.ai](https://claude.ai/artifact/Vp89EvAvetCjR7Mpu9haR2) |
| **Assíntota · Identidade**<br>Página de identidade v0.2 (out 2026): logo de duas curvas convergindo para duas retas tracejadas, paleta escolhida azul #1C3D8C + vermelho #B3362A (com quatro alternativas de tom), Manrope + IBM Plex Mono, aplicações e pendências para os sócios. Versão mais recente. | 2026-10-25 | [`artefatos/identidade/identidade-v02-azul-vermelho/`](artefatos/identidade/identidade-v02-azul-vermelho/index.html) | [claude.ai](https://claude.ai/artifact/Jedis4fu5vRdangskzSQRJ) |

## Apresentações

| Artefato | Atualizado | Pasta | Original |
|---|---|---|---|
| **Assíntota — Apresentação de topo de funil**<br>Apresentação institucional de primeira call (nov/2026) voltada à indústria química: quem somos, sócios, trajetória, gargalos, quatro frentes de otimização, método, ganhos (ainda em branco) e prova social do Operação Marítimo, fechando com convite para conversa de 30 minutos. | 2026-11-15 | [`artefatos/apresentacoes/topo-de-funil/`](artefatos/apresentacoes/topo-de-funil/roteiro.md) | [claude.ai](https://claude.ai/artifact/7ZjPMESzmVw29PdcR9CG5h) |

## Páginas e análises

| Artefato | Atualizado | Pasta | Original |
|---|---|---|---|
| **Funil High Ticket Assíntota**<br>Funil comercial B2B high ticket em três etapas (topo: comercial gera desejo; meio: Belluci + TI mostram o software; fundo: pitch de R$30–50 mil e tentativa de contrato de exclusividade de R$100 mil), com roteiro de 5 passos. Sem capability db/state. | 2026-11-15 | [`artefatos/paginas/funil-high-ticket/`](artefatos/paginas/funil-high-ticket/index.html) | [claude.ai](https://claude.ai/artifact/Svk8F5e7VQ55yUDVUqQuTV) |

## Todos os arquivos

| Arquivo | Tamanho | De onde |
|---|---|---|
| [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | 992 B | CI: JSON válido e mapa em dia |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | 1.8 KB | publica o painel no GitHub Pages a cada push na main |
| [`.github/workflows/preview.yml`](.github/workflows/preview.yml) | 1.2 KB |  |
| [`.gitignore`](.gitignore) | 29 B | o que nunca entra no git |
| [`CLAUDE.md`](CLAUDE.md) | 1.4 KB | regras para agentes: privacidade e como arquivar artefato novo |
| [`CNAME`](CNAME) | 24 B |  |
| [`DESIGN.md`](DESIGN.md) | 10.9 KB | identidade visual: conceito, cor, tipo, logo, aplicações, divergências |
| [`ONBOARDING.md`](ONBOARDING.md) | 3.0 KB |  |
| [`README.md`](README.md) | 1.7 KB | porta de entrada: o que é a Assíntota e como usar este repositório |
| [`app/app.css`](app/app.css) | 7.4 KB | o painel: layout (cores vêm de marca/tokens.css) |
| [`app/app.js`](app/app.js) | 16.4 KB | o painel: lê o catálogo, salva pendências e links |
| [`app/index.html`](app/index.html) | 4.4 KB | o painel: abas e formulários |
| [`artefatos/apresentacoes/topo-de-funil/meta.json`](artefatos/apresentacoes/topo-de-funil/meta.json) | 961 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/deck.css`](artefatos/apresentacoes/topo-de-funil/project/deck.css) | 3.2 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/deck.json`](artefatos/apresentacoes/topo-de-funil/project/deck.json) | 1.1 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/cover.html`](artefatos/apresentacoes/topo-de-funil/project/slides/cover.html) | 973 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/equipe.html`](artefatos/apresentacoes/topo-de-funil/project/slides/equipe.html) | 1.2 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/fazemos.html`](artefatos/apresentacoes/topo-de-funil/project/slides/fazemos.html) | 963 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/geramos.html`](artefatos/apresentacoes/topo-de-funil/project/slides/geramos.html) | 900 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/metodo.html`](artefatos/apresentacoes/topo-de-funil/project/slides/metodo.html) | 1.0 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/problema.html`](artefatos/apresentacoes/topo-de-funil/project/slides/problema.html) | 803 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/prova.html`](artefatos/apresentacoes/topo-de-funil/project/slides/prova.html) | 870 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/proximo.html`](artefatos/apresentacoes/topo-de-funil/project/slides/proximo.html) | 1009 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/quem.html`](artefatos/apresentacoes/topo-de-funil/project/slides/quem.html) | 1.0 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/project/slides/trajetoria.html`](artefatos/apresentacoes/topo-de-funil/project/slides/trajetoria.html) | 1001 B | Assíntota — Apresentação de topo de funil |
| [`artefatos/apresentacoes/topo-de-funil/roteiro.md`](artefatos/apresentacoes/topo-de-funil/roteiro.md) | 6.4 KB | Assíntota — Apresentação de topo de funil |
| [`artefatos/identidade/direcoes-de-logo/meta.json`](artefatos/identidade/direcoes-de-logo/meta.json) | 677 B | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Cauda.dc.html`](artefatos/identidade/direcoes-de-logo/project/Cauda.dc.html) | 1.7 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Convergencia.dc.html`](artefatos/identidade/direcoes-de-logo/project/Convergencia.dc.html) | 2.3 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Discreto.dc.html`](artefatos/identidade/direcoes-de-logo/project/Discreto.dc.html) | 2.0 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Hiperbole.dc.html`](artefatos/identidade/direcoes-de-logo/project/Hiperbole.dc.html) | 1.8 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Main.dc.html`](artefatos/identidade/direcoes-de-logo/project/Main.dc.html) | 1.7 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/Reducao.dc.html`](artefatos/identidade/direcoes-de-logo/project/Reducao.dc.html) | 8.6 KB | Assíntota — direções de logo |
| [`artefatos/identidade/direcoes-de-logo/project/canvas.json`](artefatos/identidade/direcoes-de-logo/project/canvas.json) | 922 B | Assíntota — direções de logo |
| [`artefatos/identidade/identidade-design/meta.json`](artefatos/identidade/identidade-design/meta.json) | 780 B | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Cartoes.dc.html`](artefatos/identidade/identidade-design/project/Cartoes.dc.html) | 5.3 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Landing.dc.html`](artefatos/identidade/identidade-design/project/Landing.dc.html) | 8.9 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/LinkedIn.dc.html`](artefatos/identidade/identidade-design/project/LinkedIn.dc.html) | 1.9 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Logos.dc.html`](artefatos/identidade/identidade-design/project/Logos.dc.html) | 10.4 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Main.dc.html`](artefatos/identidade/identidade-design/project/Main.dc.html) | 4.4 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Paleta.dc.html`](artefatos/identidade/identidade-design/project/Paleta.dc.html) | 6.4 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Post.dc.html`](artefatos/identidade/identidade-design/project/Post.dc.html) | 3.5 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/Proposta.dc.html`](artefatos/identidade/identidade-design/project/Proposta.dc.html) | 3.2 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/SlideCapa.dc.html`](artefatos/identidade/identidade-design/project/SlideCapa.dc.html) | 2.1 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/SlideMetodo.dc.html`](artefatos/identidade/identidade-design/project/SlideMetodo.dc.html) | 3.0 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-design/project/canvas.json`](artefatos/identidade/identidade-design/project/canvas.json) | 1.3 KB | Assíntota — Identidade |
| [`artefatos/identidade/identidade-v02-azul-vermelho/index.html`](artefatos/identidade/identidade-v02-azul-vermelho/index.html) | 35.4 KB | Assíntota · Identidade |
| [`artefatos/identidade/identidade-v02-azul-vermelho/meta.json`](artefatos/identidade/identidade-v02-azul-vermelho/meta.json) | 507 B | Assíntota · Identidade |
| [`artefatos/identidade/identidade-v1-cobre/index.html`](artefatos/identidade/identidade-v1-cobre/index.html) | 14.2 KB | Identidade Assíntota |
| [`artefatos/identidade/identidade-v1-cobre/meta.json`](artefatos/identidade/identidade-v1-cobre/meta.json) | 434 B | Identidade Assíntota |
| [`artefatos/identidade/logo/meta.json`](artefatos/identidade/logo/meta.json) | 801 B | Assíntota — logo |
| [`artefatos/identidade/logo/project/Base.dc.html`](artefatos/identidade/logo/project/Base.dc.html) | 1.7 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Chao.dc.html`](artefatos/identidade/logo/project/Chao.dc.html) | 1.8 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Escuro.dc.html`](artefatos/identidade/logo/project/Escuro.dc.html) | 1.6 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Feixe.dc.html`](artefatos/identidade/logo/project/Feixe.dc.html) | 2.1 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Fio.dc.html`](artefatos/identidade/logo/project/Fio.dc.html) | 2.0 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Gradiente.dc.html`](artefatos/identidade/logo/project/Gradiente.dc.html) | 2.3 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Icone.dc.html`](artefatos/identidade/logo/project/Icone.dc.html) | 1.7 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Main.dc.html`](artefatos/identidade/logo/project/Main.dc.html) | 1.6 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Pontos.dc.html`](artefatos/identidade/logo/project/Pontos.dc.html) | 1.8 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Regua.dc.html`](artefatos/identidade/logo/project/Regua.dc.html) | 2.2 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Selo.dc.html`](artefatos/identidade/logo/project/Selo.dc.html) | 1.7 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/Zeno.dc.html`](artefatos/identidade/logo/project/Zeno.dc.html) | 2.2 KB | Assíntota — logo |
| [`artefatos/identidade/logo/project/canvas.json`](artefatos/identidade/logo/project/canvas.json) | 1.8 KB | Assíntota — logo |
| [`artefatos/identidade/logos-catenaria/meta.json`](artefatos/identidade/logos-catenaria/meta.json) | 811 B | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Assintota-Convergencia.dc.html`](artefatos/identidade/logos-catenaria/project/Assintota-Convergencia.dc.html) | 2.4 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Assintota-Falta.dc.html`](artefatos/identidade/logos-catenaria/project/Assintota-Falta.dc.html) | 2.1 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Assintota-Limite.dc.html`](artefatos/identidade/logos-catenaria/project/Assintota-Limite.dc.html) | 1.9 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Catenaria-Arco.dc.html`](artefatos/identidade/logos-catenaria/project/Catenaria-Arco.dc.html) | 2.1 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Catenaria-Elos.dc.html`](artefatos/identidade/logos-catenaria/project/Catenaria-Elos.dc.html) | 2.5 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Hibrido-Arco.dc.html`](artefatos/identidade/logos-catenaria/project/Hibrido-Arco.dc.html) | 2.5 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Hibrido-Elos.dc.html`](artefatos/identidade/logos-catenaria/project/Hibrido-Elos.dc.html) | 2.4 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Hibrido-Vale.dc.html`](artefatos/identidade/logos-catenaria/project/Hibrido-Vale.dc.html) | 2.6 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/Main.dc.html`](artefatos/identidade/logos-catenaria/project/Main.dc.html) | 2.2 KB | Logos Catenária e Assíntota |
| [`artefatos/identidade/logos-catenaria/project/canvas.json`](artefatos/identidade/logos-catenaria/project/canvas.json) | 2.2 KB | Logos Catenária e Assíntota |
| [`artefatos/paginas/funil-high-ticket/index.html`](artefatos/paginas/funil-high-ticket/index.html) | 16.9 KB | Funil High Ticket Assíntota |
| [`artefatos/paginas/funil-high-ticket/meta.json`](artefatos/paginas/funil-high-ticket/meta.json) | 487 B | Funil High Ticket Assíntota |
| [`index.html`](index.html) | 261 B | raiz do site: redireciona para app/ |
| [`marca/assintota-chapada.svg`](marca/assintota-chapada.svg) | 1.2 KB | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-favicon-32.svg`](marca/assintota-favicon-32.svg) | 326 B | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-favicon.svg`](marca/assintota-favicon.svg) | 372 B | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-horizontal.svg`](marca/assintota-horizontal.svg) | 536 B | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-icone-app.svg`](marca/assintota-icone-app.svg) | 496 B | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-principal-noturna.svg`](marca/assintota-principal-noturna.svg) | 1.1 KB | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-principal.svg`](marca/assintota-principal.svg) | 1.1 KB | logo pronto (ver DESIGN.md › Logo) |
| [`marca/assintota-simbolo-vale.svg`](marca/assintota-simbolo-vale.svg) | 484 B | logo pronto (ver DESIGN.md › Logo) |
| [`marca/tokens.css`](marca/tokens.css) | 1.0 KB | variáveis CSS da identidade (claro e escuro) |
| [`marca/tokens.json`](marca/tokens.json) | 1.2 KB | as mesmas cores e fontes, para o painel e scripts |
| [`onboarding/index.html`](onboarding/index.html) | 50.8 KB |  |
| [`projeto.json`](projeto.json) | 63 B | qual repositório é este (interno ou site) e o link do outro |
| [`scripts/mapa.py`](scripts/mapa.py) | 9.4 KB | gera dados/catalogo.json e MAPA.md; --checa é o que a CI roda |
| [`testes/README.md`](testes/README.md) | 545 B |  |
| [`testes/modelo/index.html`](testes/modelo/index.html) | 2.0 KB |  |
