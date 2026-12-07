# Onboarding — mexer no repositório sem saber programar

Para sócios e parceiros da Kithara/Assíntota que não são da área técnica.

**Versão visual, com checklist e prompts prontos para copiar: <https://kithara-tech.github.io/assintota/onboarding/>** (código em [`onboarding/`](onboarding/)).
Você não vai escrever código: vai **pedir em português** ao Claude Code, e ele faz.
O Pablo (CTO) revisa tudo antes de ir para o ar. Não tem como você quebrar nada.

## As 5 palavras que você precisa saber

| Palavra | O que é, na prática |
|---|---|
| **Repositório** | A pasta da empresa na nuvem (GitHub), com histórico de tudo |
| **Branch** | Uma cópia sua para rascunho. O original não muda |
| **Pull Request (PR)** | O pedido "Pablo, revisa e aprova minha mudança?" |
| **Preview** | Link temporário para ver sua mudança no ar antes de aprovar (aparece num comentário do PR em ~2 min) |
| **Merge** | O Pablo aprovou: sua mudança entrou de verdade |

## Uma vez só: preparar

1. Crie conta em <https://github.com/signup> e mande seu **nome de usuário** ao Pablo.
2. Aceite o convite que chega no seu e-mail (organização `kithara-tech`).
3. Abra <https://claude.ai/code>, conecte o GitHub e escolha o repositório `kithara-tech/assintota-site`.
   (Precisa de plano pago do Claude — Pro ou acima.)

## Como pedir qualquer coisa

Escreva no Claude Code como falaria com uma pessoa. Bom pedido = **o que** + **para quê** + **como você quer ver o resultado**.

> "Começa o onboarding. Meu nome é Daniel."

> "Quero uma página com minha foto e uma frase sobre o que faço na Assíntota, para mandar a um lead."

O Claude já sabe as regras do repositório (estão no `CLAUDE.md`): trabalha numa branch, só dentro de `testes/<seu-nome>/`, usa a identidade visual e abre o PR. No final ele te dá o link do PR, e o preview chega lá em seguida.

## Trilha de missões

Faça na ordem. Cada uma é um PR.

1. **Sua página** — `testes/<seu-nome>/`: foto, nome, papel e uma frase. Parte do modelo pronto em `testes/modelo/`.
2. **Design** — peça 3 versões visuais da sua página (seletor na própria página para alternar) e escolha uma. Usa as cores e fontes de `marca/tokens.css`.
3. **Peça de venda** — uma página de uma tela para um lead real ou fictício (dor, o que fazemos, próximo passo), seguindo o `DESIGN.md`.
4. **Automação** — descreva um processo chato que você repete (ex.: "toda vez que entra um lead eu copio dados para o Trello") e peça ao Claude para propor e montar uma automação. Ele escreve um plano em `testes/<seu-nome>/automacao.md` antes de construir.

## Se travar

Peça: **"Cria o relatório de ajuda."** O Claude gera `testes/<seu-nome>/AJUDA.md` com o que você tentou, o erro exato e o que ele acha que é. Mande o link para o Pablo.

## Combinados

- Tudo que é aprovado em `testes/` **fica público na internet**. Só foto e texto que podem estar abertos. Nada de dado de cliente, contrato ou número financeiro.
- Fora de `testes/` só com o Pablo junto.
