# CLAUDE.md — assintota-site

**Este repositório é PÚBLICO, e o site também.** Tudo que entra aqui fica aberto na
internet, e o histórico do git guarda para sempre.

- O conteúdo vem do `kithara-tech/assintota-interno` (privado) pelo
  `scripts/exporta-site.py` de lá, que copia só o que está no `site.json` dele.
  Mudança de conteúdo se faz **lá** e se exporta para cá. Não edite artefatos aqui.
- Nunca traga para cá: nomes de clientes ou prospects, números de retirada ou de
  receita, planos pessoais, nada marcado "confidencial". Na dúvida, fica no interno.
- Mudou algo aqui (ex.: README)? Rode `python3 scripts/mapa.py` e commite o
  `dados/catalogo.json` e o `MAPA.md`; a CI falha se estiverem velhos.
- `DESIGN.md` e `marca/` são a fonte da verdade visual; peças novas usam `marca/tokens.css`.
