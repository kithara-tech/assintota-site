#!/usr/bin/env python3
"""Gera o mapa do repositório: dados/catalogo.json (lido pelo app) e MAPA.md (lido no GitHub).

Fontes, todas versionadas:
  artefatos/<categoria>/<slug>/meta.json   um por artefato
  links.json                               links externos (Drive, Notion, Trello...)
  pendencias.json                          decisões e tarefas
  marca/tokens.json                        cores e fontes da identidade

Só biblioteca padrão. `--checa` não escreve nada: sai com 1 se o mapa estiver
desatualizado ou se algum meta.json apontar para arquivo que não existe (é o que a CI roda).
"""
import json
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SAIDA_JSON = RAIZ / "dados" / "catalogo.json"
SAIDA_MD = RAIZ / "MAPA.md"
IGNORA = {".git", "node_modules", ".venv", "__pycache__"}
GERADOS = {"dados/catalogo.json", "MAPA.md"}
CATEGORIAS = {
    "identidade": "Identidade visual",
    "apresentacoes": "Apresentações",
    "documentos": "Documentos",
    "paginas": "Páginas e análises",
}
# O que cada pasta de topo guarda; aparece no mapa e no app.
PASTAS = {
    "artefatos": "cópia versionada de tudo que foi feito no claude.ai, uma pasta por artefato",
    "marca": "logo em SVG e tokens de cor e fonte; a fonte da verdade visual",
    "app": "o painel de gestão (HTML, CSS e JS puros, sem build)",
    "dados": "gerado pelo scripts/mapa.py; não editar à mão",
    "scripts": "mapa.py (gera o mapa) e painel.py (serve o app e salva edições)",
    ".github": "CI (checagens) e CD (deploy do painel no GitHub Pages)",
}


def ler_json(caminho, padrao):
    try:
        return json.loads(caminho.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return padrao


def arquivos_versionados():
    """Lista o que o git versiona (mais os novos não ignorados); fora do git, varre a pasta."""
    try:
        saida = subprocess.run(
            ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
            cwd=RAIZ, capture_output=True, text=True, check=True,
        ).stdout
        nomes = [n for n in saida.splitlines() if n]
    except (OSError, subprocess.CalledProcessError):
        nomes = [
            str(p.relative_to(RAIZ)) for p in RAIZ.rglob("*")
            if p.is_file() and not IGNORA.intersection(p.relative_to(RAIZ).parts)
        ]
    return sorted(n for n in nomes if n not in GERADOS and (RAIZ / n).is_file())


# Descrição de arquivos soltos; os de artefato herdam o título do artefato.
ARQUIVOS = {
    "README.md": "porta de entrada: o que é a Assíntota e como usar este repositório",
    "DESIGN.md": "identidade visual: conceito, cor, tipo, logo, aplicações, divergências",
    "AGENTS.md": "regras para agentes: privacidade e como arquivar artefato novo",
    "CLAUDE.md": "aponta para o AGENTS.md",
    "links.json": "links externos (Drive, Trello); editável pelo painel",
    "pendencias.json": "decisões e tarefas abertas; editável pelo painel",
    ".gitignore": "o que nunca entra no git",
    "app/index.html": "o painel: abas e formulários",
    "app/app.js": "o painel: lê o catálogo, salva pendências e links",
    "app/app.css": "o painel: layout (cores vêm de marca/tokens.css)",
    "marca/tokens.css": "variáveis CSS da identidade (claro e escuro)",
    "marca/tokens.json": "as mesmas cores e fontes, para o painel e scripts",
    "scripts/mapa.py": "gera dados/catalogo.json e MAPA.md; --checa é o que a CI roda",
    "scripts/painel.py": "serve o painel em 127.0.0.1:4322 e salva as edições",
    ".github/workflows/ci.yml": "CI: JSON válido e mapa em dia",
    ".github/workflows/pages.yml": "publica o painel no GitHub Pages a cada push na main",
    "index.html": "raiz do site: redireciona para app/",
    "projeto.json": "qual repositório é este (interno ou site) e o link do outro",
    "scripts/exporta-site.py": "copia a parte pública para o repositório assintota-site",
    "site.json": "lista do que é público: o que o exporta-site.py copia",
}


def descricao(caminho, artefato_de):
    if caminho in artefato_de:
        return artefato_de[caminho]
    if caminho in ARQUIVOS:
        return ARQUIVOS[caminho]
    if caminho.startswith("marca/") and caminho.endswith(".svg"):
        return "logo pronto (ver DESIGN.md › Logo)"
    return ""


def artefatos():
    itens, erros = [], []
    for meta in sorted((RAIZ / "artefatos").glob("*/*/meta.json")):
        pasta = meta.parent
        dado = ler_json(meta, {})
        rel = pasta.relative_to(RAIZ).as_posix()
        arquivos = sorted(
            p.relative_to(pasta).as_posix() for p in pasta.rglob("*")
            if p.is_file() and p.name != "meta.json"
        )
        for nome in dado.get("arquivos", []):
            if not (pasta / nome).exists():
                erros.append(f"{rel}/meta.json cita {nome}, que não existe")
        principal = next((a for a in ("index.html", "roteiro.md", "documento.md") if a in arquivos),
                         arquivos[0] if arquivos else None)
        itens.append({
            "slug": pasta.name,
            "categoria": dado.get("categoria") or pasta.parent.name,
            "titulo": dado.get("titulo", pasta.name),
            "tipo": dado.get("tipo", ""),
            "url": dado.get("url", ""),
            "atualizado": dado.get("atualizado", ""),
            "resumo": dado.get("resumo", ""),
            "pasta": rel,
            "principal": f"{rel}/{principal}" if principal else None,
            "arquivos": arquivos,
        })
    itens.sort(key=lambda a: (a["atualizado"], a["titulo"]), reverse=True)
    return itens, erros


def tamanho(n):
    for unidade in ("B", "KB", "MB"):
        if n < 1024 or unidade == "MB":
            return f"{n:.0f} {unidade}" if unidade == "B" else f"{n:.1f} {unidade}"
        n /= 1024


def montar():
    arts, erros = artefatos()
    artefato_de = {}
    for a in arts:
        for nome in a["arquivos"] + ["meta.json"]:
            artefato_de[f"{a['pasta']}/{nome}"] = a["titulo"]
    arquivos = [
        {"caminho": c, "bytes": (RAIZ / c).stat().st_size, "descricao": descricao(c, artefato_de)}
        for c in arquivos_versionados()
    ]
    projeto = ler_json(RAIZ / "projeto.json", {})
    links = ler_json(RAIZ / "links.json", [])
    pend = ler_json(RAIZ / "pendencias.json", [])
    catalogo = {
        "repo": projeto.get("repo", ""),
        "publico": bool(projeto.get("publico")),
        "irmao": projeto.get("irmao", {}),
        "categorias": CATEGORIAS,
        "pastas": PASTAS,
        "artefatos": arts,
        "links": links,
        "pendencias": pend,
        "tokens": ler_json(RAIZ / "marca" / "tokens.json", {}),
        "arquivos": arquivos,
    }
    return catalogo, erros


def markdown(cat):
    linhas = [
        "# Mapa da Assíntota",
        "",
        "Gerado por `scripts/mapa.py` a partir dos `meta.json`, do `links.json` e do",
        "`pendencias.json`. Não edite à mão: rode `python3 scripts/mapa.py`.",
        "",
        "| | |",
        "|---|---|",
        f"| Artefatos | {len(cat['artefatos'])} |",
        f"| Links externos | {len(cat['links'])} |",
        f"| Pendências abertas | {sum(1 for p in cat['pendencias'] if p.get('estado') != 'feito')} |",
        f"| Arquivos no repositório | {len(cat['arquivos'])} |",
        "",
        "## Pastas",
        "",
        "| Pasta | O que guarda |",
        "|---|---|",
    ]
    linhas += [f"| `{p}/` | {d} |" for p, d in cat["pastas"].items()]
    for chave, nome in cat["categorias"].items():
        grupo = [a for a in cat["artefatos"] if a["categoria"] == chave]
        if not grupo:
            continue
        linhas += ["", f"## {nome}", "", "| Artefato | Atualizado | Pasta | Original |", "|---|---|---|---|"]
        for a in grupo:
            alvo = a["principal"] or a["pasta"]
            linhas.append(
                f"| **{a['titulo']}**<br>{a['resumo']} | {a['atualizado']} | "
                f"[`{a['pasta']}/`]({alvo}) | [claude.ai]({a['url']}) |"
            )
    if cat["links"]:
        linhas += ["", "## Links externos", "", "| Item | Fonte | Nota |", "|---|---|---|"]
        for l in cat["links"]:
            linhas.append(f"| [{l.get('titulo','')}]({l.get('url','')}) | {l.get('fonte','')} | {l.get('nota','')} |")
    linhas += ["", "## Todos os arquivos", "", "| Arquivo | Tamanho | De onde |", "|---|---|---|"]
    for f in cat["arquivos"]:
        linhas.append(f"| [`{f['caminho']}`]({f['caminho']}) | {tamanho(f['bytes'])} | {f['descricao']} |")
    return "\n".join(linhas) + "\n"


def main():
    checa = "--checa" in sys.argv
    cat, erros = montar()
    novo_json = json.dumps(cat, ensure_ascii=False, indent=1) + "\n"
    novo_md = markdown(cat)
    if checa:
        velhos = [p for p, novo in ((SAIDA_JSON, novo_json), (SAIDA_MD, novo_md))
                  if not p.exists() or p.read_text(encoding="utf-8") != novo]
        for p in velhos:
            erros.append(f"{p.relative_to(RAIZ)} desatualizado: rode python3 scripts/mapa.py e commite")
        for e in erros:
            print(f"::error::{e}")
        print("mapa ok" if not erros else f"{len(erros)} problema(s)")
        return 1 if erros else 0
    SAIDA_JSON.parent.mkdir(exist_ok=True)
    SAIDA_JSON.write_text(novo_json, encoding="utf-8")
    SAIDA_MD.write_text(novo_md, encoding="utf-8")
    for e in erros:
        print(f"aviso: {e}")
    print(f"{len(cat['artefatos'])} artefatos, {len(cat['links'])} links, "
          f"{len(cat['pendencias'])} pendências, {len(cat['arquivos'])} arquivos")
    return 0


if __name__ == "__main__":
    sys.exit(main())
