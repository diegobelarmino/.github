# Auditoria de organização

Padrão mínimo de todo repositório da conta. O objetivo não é burocracia: é qualquer
pessoa (ou agente) conseguir entender e rodar o projeto sem perguntar nada.

## Por repositório

| Item | Obrigatório | Como verificar |
| --- | --- | --- |
| Descrição preenchida | sim | campo *About*, uma frase, sem "meu projeto" |
| 5–10 topics | sim | linguagem, domínio, tipo de projeto |
| `README.md` com: o que é, como rodar, exemplo | sim | alguém consegue rodar só com o README |
| `LICENSE` | sim | MIT, salvo exceção justificada |
| `.gitignore` adequado à stack | sim | sem `.venv/`, `node_modules/`, `dist/`, `.env` |
| CI verde no `main` | sim | badge no README aponta pra branch certa |
| `CHANGELOG.md` | se publica versão | seção `[Não lançado]` sempre presente |
| `.github/dependabot.yml` | recomendado | atualização semanal de dependências |
| `.github/CODEOWNERS` | opcional | só em repo com mais de um mantenedor |

## Estrutura de pastas

```text
Biblioteca        src/<pacote>/ + tests/
Aplicação web     app/ + templates/ + static/ + deploy/
Script/desafio    src/ + data/ + output/
```

Regras:

- código importável nunca na raiz (`main.py` solto é sinal de script, não pacote)
- teste mora em `tests/`, espelhando o nome do módulo testado
- dado de entrada em `data/`, artefato gerado em `output/` (ou `dist/`)
- configuração de servidor em `deploy/`, nunca misturada com o código
- nada de arquivo temporário, `.env`, planilha de teste ou PDF no repositório

## Nomenclatura

- repositório em `kebab-case`: `trabalho-unifecaf`, `estatistica-para-devs`
- pacote Python em `snake_case`: `inspecao`
- pacote npm em `kebab-case` ou escopo: `@diegobelarmino/alguma-coisa`
- branch: `main` como padrão; trabalho em `feat/...`, `fix/...`, `docs/...`
- commit: imperativo, curto, com prefixo quando ajudar (`feat:`, `fix:`, `docs:`, `ci:`)

## Segurança

- nenhum segredo no repositório; token só em variável de ambiente ou secret
- se um segredo vazar: revogar primeiro, limpar depois
- publicação em registry (PyPI/npm) via Trusted Publishing (OIDC), sem token longo
- dependências fixadas com versão mínima no papel (`>=`), lockfile quando houver app

## Releases

1. atualizar `CHANGELOG.md` (mover `[Não lançado]` para a versão)
2. subir a versão no manifesto (`pyproject.toml` / `package.json`)
3. tag `vX.Y.Z` + release no GitHub com o mesmo texto
4. publicar pelo workflow (nunca da máquina local)

## Roteiro de auditoria

Para cada repositório:

1. `GET /repos/{owner}/{repo}` → `description`, `topics`, `license`, `default_branch`
2. `GET /repos/{owner}/{repo}/contents/` → README, LICENSE, .gitignore
3. `GET /repos/{owner}/{repo}/actions/runs?per_page=1` → conclusão do último run
4. comparar com este documento e listar o que falta
5. corrigir o que for mecânico (descrição, topics, arquivo padrão) e abrir issue
   para o que exige decisão de projeto
