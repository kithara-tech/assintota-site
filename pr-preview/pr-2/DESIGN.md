# DESIGN.md — identidade visual da Assíntota

Fonte da verdade visual da Assíntota. Quem for fazer slide, proposta, site, post
ou painel começa por aqui. Os valores legíveis por máquina estão em
[`marca/tokens.json`](marca/tokens.json) e [`marca/tokens.css`](marca/tokens.css);
os logos prontos, em [`marca/`](marca/). Se mudar algo aqui, mude lá também
(e vice-versa).

**Versão vigente: v0.2 · azul + vermelho · 25/10/2026.** Origem:
[`artefatos/identidade/identidade-v02-azul-vermelho/`](artefatos/identidade/identidade-v02-azul-vermelho/index.html)
([original](https://claude.ai/artifact/Jedis4fu5vRdangskzSQRJ)). O tom exato da
dupla ainda está em aberto (ver [Decisões em aberto](#decisões-em-aberto)).

## Conceito

> **Para todo ε > 0, existe uma decisão melhor.**

Uma assíntota é a reta da qual uma curva chega tão perto quanto se queira. No
logo há duas:

| Elemento | Cor | O que diz |
|---|---|---|
| Curva superior | primária | **O modelo desce da teoria.** Otimização, ML e dados começam abstratos e convergem para o que a planta consegue executar. |
| Curva inferior | secundária | **A operação puxa para o real.** Turno, máquina, estoque e gente: o dado do chão que corrige o modelo. |
| Retas tracejadas | cinza | **O ótimo como direção.** Ninguém promete o ótimo absoluto; a promessa é chegar cada vez mais perto, de forma medida. |

- **Nome:** `assíntota`, em minúsculas e com acento. O domínio não leva acento (`assintota.com.br`).
- **Lema:** `do modelo ao chão de fábrica` — sempre em caixa baixa, em mono.
- **Descritor:** otimização, dados e software para a indústria.
- **Frase de post:** "O ótimo é uma assíntota."
- **Método (4 passos):** 01 Diagnóstico · 02 Modelo · 03 Piloto · 04 Escala — "Quatro passos. Cada um mais perto."

## Cor

A cor é sinal, não fundo. Nenhuma página é colorida inteira: muito papel,
grafite para ler, cor só onde a curva aparece.

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--c1` primária | `#1C3D8C` | `#93B2F0` | curva do modelo, títulos, rótulos mono, links |
| `--c2` secundária | `#B3362A` | `#EE8E7E` | curva da operação, ponto de destaque, alerta |
| `--grafite` | `#16181C` | `#ECE9E2` | texto |
| `--papel` | `#F3F1EC` | `#111317` | fundo |
| `--papel-2` | `#EAE7E0` | `#181B20` | placas, cartões |
| `--cinza` | `#5A5C60` | `#A2A3A3` | tracejado, legendas |
| `--regua` | `#CFCCC4` | `#2F3238` | filetes, bordas |
| `--noite` | `#0F1217` | `#07090C` | fundo de slide, banner, frente do cartão |
| sobre noite | `#ECE9E2` / cinza `#9EA2A8` | | texto em peça escura |

**Proporção de uso:** papel 60 · grafite 22 · primária 10 · secundária 6 · cinza 2.

Em peça escura (noite), as curvas usam as versões claras (`#93B2F0`, `#EE8E7E`).

### Tons alternativos (ainda em aberto)

| Versão | Primária / secundária (claro) | Escuro | Leitura |
|---|---|---|---|
| **Escolhida** | `#1C3D8C` / `#B3362A` | `#93B2F0` / `#EE8E7E` | azul firme e vermelho tijolo; institucional e memorável |
| Marinho + terracota | `#142B5C` / `#C0492F` | `#8AA6DE` / `#F0977F` | a mais sóbria |
| Cobalto + carmim | `#1F4FD1` / `#C8102E` | `#8FAEFF` / `#FF8A94` | ganha em tela, perde no impresso |
| Petróleo + óxido | `#1D4E63` / `#A8432A` | `#86C1D6` / `#E8957C` | lembra planta industrial |
| Invertida | `#B3362A` / `#1C3D8C` | | modelo em vermelho, operação em azul |

## Tipografia

Duas vozes, ambas no Google Fonts:

| Família | Pesos | Uso |
|---|---|---|
| **Manrope** | 400–800 | nome, títulos, texto corrido |
| **IBM Plex Mono** | 400, 500 | lema, rótulos, números, trechos técnicos — a "voz de engenharia" |

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap">
```

| Nível | Spec |
|---|---|
| Wordmark | Manrope 700, letter-spacing −0.04em |
| Tese / manchete | Manrope 700–800, −0.03em, cor primária |
| Título | 44 / 700, −0.025em, cor primária |
| Subtítulo | 24 / 600 |
| Corpo | 17 / 400, entrelinha 1.55, até ~60ch |
| Rótulo | IBM Plex Mono 13, +0.04em, caixa baixa, cor primária |

## Logo

Arquivos prontos em [`marca/`](marca/), com cores literais (paleta escolhida).
O texto dos SVGs é `<text>` em Manrope/Plex Mono — em máquina sem as fontes,
converta para contorno antes de mandar para gráfica.

| Arquivo | Versão | Quando usar |
|---|---|---|
| `assintota-principal.svg` | Principal | fundo claro; uso preferencial |
| `assintota-principal-noturna.svg` | Noturna | fundo escuro: slides, banners |
| `assintota-chapada.svg` | Chapada (uma cor) | impressão, bordado, carimbo |
| `assintota-horizontal.svg` | Horizontal | cabeçalho, rodapé, assinatura de e-mail |
| `assintota-simbolo-vale.svg` | Símbolo "Vale" | sai da reta, toca o mínimo, volta |
| `assintota-icone-app.svg` | Ícone 120 px | avatar, app |
| `assintota-favicon.svg` / `-32.svg` | Favicon 64 / 32 px | navegador |

**Anatomia do principal:** duas retas tracejadas cinza (traço 8 8); curva
superior em primária com ponto no início; curva inferior em secundária com ponto
no fim; wordmark e lema no centro.

**Regras**

- **Área de proteção:** a altura do "a" em volta do logo inteiro.
- **Mínimo:** 160 px de largura para o principal. Abaixo disso, horizontal ou ícone.
- **Sem tracejado abaixo de 48 px** (ícone e favicon).
- **Não fazer:** inverter as cores das curvas, inclinar as retas, apagar o tracejado, colorir o fundo inteiro.

## Aplicações

Mockups de todas em [`identidade-v02-azul-vermelho`](artefatos/identidade/identidade-v02-azul-vermelho/index.html)
e em [`identidade-design/project/`](artefatos/identidade/identidade-design/project/).

| Peça | Formato | Receita |
|---|---|---|
| Cartão | 90 × 50 mm | frente noite com logo; verso papel: nome Manrope 700, cargo mono primária, contato mono, tracejado + curva secundária no rodapé |
| Banner LinkedIn | 1584 × 396 | fundo noite, duas retas e duas curvas, tese + descritor; lado esquerdo livre para a foto |
| Post | 1080 × 1080 | papel, `lim f(x) = L`, "O ótimo é uma assíntota.", gráfico planilha → modelo → piloto → escala, rodapé wordmark + lema |
| Slide de capa | 16:9 | noite, "apresentação institucional · [mês/ano]", wordmark grande, lema |
| Slide de método | 16:9 | papel, os 4 passos sobre a curva |
| Proposta A4 | capa | papel, "assíntota · confidencial", "proposta técnica e comercial", [Título], "Para [Cliente] · [planta]", rodapé data · versão · e-mail |
| Site | landing | hero "Do modelo ao chão de fábrica.", CTA "Agendar um diagnóstico", 4 frentes (Otimização · Previsão e dados · Software industrial · Ferramentas para quem opera), método, time, contato |
| Painel interno | web | [`app/`](app/) usa `marca/tokens.css` direto |

**Cargos no cartão:** Pablo Carvalho — CPO · IA, dados e produto; Belucci
Bernardino — Otimização e ML; Daniel Carvalho — Comercial e marketing. (A v0.2
ainda traz Daniel Yuki — CTO · software, que hoje atua como consultor externo.)

## Onde o que já foi feito diverge

Conferido peça por peça. Ao refazer qualquer uma, alinhe com esta página.

| Peça | Divergência |
|---|---|
| Páginas de análise interna (3) | fundo `#F6F7FA` e tinta `#151B2B` (frios) em vez de papel/grafite; uma delas acrescenta verde `#1F7A4D` e âmbar `#9A6A00` para estados |
| Página `funil-high-ticket` | alinhada; o logo usa curva azul + ponto vermelho (é o "Vale") |
| Uma proposta de ideias para prospect | a que mais destoa: Instrument Serif + Inter, `#2B59C3` / `#C8372D`, papel `#F6F3EE`; curva vermelha sobre tracejado marinho |
| Todos os decks | alinhados no essencial: Manrope + IBM Plex Mono, `#1C3D8C` / `#B3362A`, grafite `#16181C`, noite `#0E1116`–`#0F1217`. Nenhum usa design system: cada um tem o próprio `deck.css` |
| Deck de parceiros e o da primeira conversa com cliente | papel `#F5F3EE`, cinza `#55575C`, régua `#D6D2C9`; títulos 700 em grafite; eyebrow em vermelho maiúsculo (a regra é mono caixa baixa); mini símbolo Vale no rodapé |
| Deck comercial V2 e [`topo-de-funil`](artefatos/apresentacoes/topo-de-funil/roteiro.md) | papel `#F3F1EC`, cinza `#4A4C50`, régua `#CFCCC4`; títulos 800 com h2 em azul; rodapé só em texto, sem símbolo |
| Deck da primeira conversa com cliente | único com ilustrações e ícones; tons extras `#E3EAF8`, `#F6DCD6`, amarelo `#F2C14E`, verdes `#9CC28A`/`#7AA86C`; capa espacial com roxo `#6E4BB0` |
| A variante "universo" desse deck | inverte tudo: papel `#070C1C`, cards `#0F1A36`, curvas nas versões claras |
| Nome do sócio | "Belucci Bernardino" em uns decks, "Belluci" em outros — padronizar em "Belucci Bernardino" |

**Para o próximo deck:** partir do `deck.css` de [`topo-de-funil`](artefatos/apresentacoes/topo-de-funil/project/deck.css)
(é o mais perto dos tokens), trocar o rodapé pelo mini símbolo Vale e manter o
eyebrow em mono caixa baixa.

## Histórico das explorações

Todas de 25/10/2026, em ordem. Nenhuma tem rótulo de decisão; servem de
referência, não de regra.

1. [`logos-catenaria`](artefatos/identidade/logos-catenaria/project/) — testou o nome **Catenária** como alternativa e híbridos; Sora / Space Grotesk, verde-água e cobre. Lemas alternativos: "O mais perto possível do ótimo.", "Sabemos onde está o limite — e quanto falta.", "Até onde a física deixa."
2. [`identidade-v1-cobre`](artefatos/identidade/identidade-v1-cobre/index.html) — apesar do "v1", é **anterior** à v0.2. Um só símbolo (o Vale, em catenária), cobre `#B4622D`, Space Grotesk + IBM Plex Sans/Mono.
3. [`direcoes-de-logo`](artefatos/identidade/direcoes-de-logo/project/) — Vale refinado, Hipérbole, Convergência, Cauda, Discreto, Redução; DM Sans, roxo/azul.
4. [`logo`](artefatos/identidade/logo/project/) — doze estudos (Feixe, Selo, Fio, Zeno, Régua…); Manrope 500/600, navy/ciano, cobre, roxo.
5. [`identidade-design`](artefatos/identidade/identidade-design/project/) — **v0.1**: o sistema que virou a v0.2, em ameixa `#4B1C46` + lavanda `#9D8FDB` + índigo `#5B4BB0`.
6. [`identidade-v02-azul-vermelho`](artefatos/identidade/identidade-v02-azul-vermelho/index.html) — **v0.2, vigente**: mesmo desenho da v0.1, recolorido em azul + vermelho, com seletor de tons e hero generativo.

## Decisões em aberto

Acompanhadas no repositório interno da Assíntota.

1. **Qual tom da dupla:** escolhida, marinho, cobalto, petróleo ou invertida.
2. **Um símbolo ou dois.** As duas curvas não funcionam pequenas; o Vale vira ícone. Se ficar um só, o Vale é o candidato.
3. **"Nunca chega".** O nome pode ser lido assim; o manifesto vira isso para "sempre mais perto do ótimo". Testar com alguém de fora da matemática.
4. **Textos:** manifesto, frentes e método são propostas, não decisões.
5. **Dados que faltam:** e-mails, telefones, domínio, CNPJ, nome completo de cada sócio.
6. **Caixa e acento:** "assíntota" ou "Assíntota" em contrato; manter o "í" em todo lugar?
7. **Registro:** busca no INPI e checagem de `assintota.com.br` e `.com` antes de investir em material.
