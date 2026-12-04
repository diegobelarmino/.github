# Template npm

Receita para publicar um pacote no npm com o mesmo padrão dos outros projetos:
TypeScript, testes, CI e publicação sem token de longa duração.

## 1. Criar o projeto

Copie para o repositório novo e troque os marcadores:

| Marcador | Onde | Exemplo |
| --- | --- | --- |
| `NOME-DO-PACOTE` | `package.json`, `src/index.ts`, docs | `@diegobelarmino/inspecao` |
| `NOME-DO-REPO` | `package.json` | `inspecao-js` |
| descrição e `keywords` | `package.json` | termos que as pessoas buscariam |

```text
package.json
tsconfig.json
src/index.ts
README.md
LICENSE
.gitignore          (node_modules, dist, coverage)
.github/workflows/ci.yml
.github/workflows/publish.yml
```

## 2. Nome do pacote

- sem escopo: `inspecao` — só se estiver livre em https://www.npmjs.com/package/inspecao
- com escopo: `@diegobelarmino/inspecao` — sempre livre, mas exige `--access public`
  em pacote público

Verifique antes:

```bash
npm view NOME-DO-PACOTE version
# 404 = livre
```

## 3. Primeira publicação (manual, uma vez)

O npm só aceita configurar Trusted Publisher para pacote que **já existe**. Então a
primeira subida é local:

```bash
npm login            # abre o navegador
npm run build
npm test
npm publish --access public
```

Em pacote público a primeira publicação precisa de `--access public`.

## 4. Publicações seguintes (pelo GitHub, sem token)

1. npmjs.com → pacote → **Settings** → **Trusted Publisher** → **GitHub Actions**
   - Organization or user: `diegobelarmino`
   - Repository: o repo do pacote
   - Workflow filename: `publish.yml`
   - Environment: `npm`
   - Allowed actions: marque `npm publish`
2. Ainda em **Settings → Publishing access**, escolha
   *Require two-factor authentication and disallow tokens*.
3. Publique pelo workflow (`release: published` ou manual).

O npm reconhece o ambiente OIDC do GitHub e emite um token de curta duração. O
`npm publish --provenance` gera attestation Sigstore assinando build + commit, que
qualquer pessoa verifica com `npm audit signatures`.

## 5. Versão e release

```bash
npm version patch   # ou minor / major — cria commit e tag
git push --follow-tags
```

Crie a release no GitHub → o workflow publica.

## Armadilhas conhecidas

- `repository.url` no `package.json` precisa bater **exatamente** com o repo do
  Trusted Publisher (inclusive `git+https://` e `.git`)
- trusted publishing exige runner hospedado pelo GitHub (self-hosted não funciona)
- exige `npm` >= 11.5.1 — por isso o workflow roda `npm install -g npm@latest`
- a configuração de Trusted Publisher expira se a primeira publicação não acontecer
  em 2 dias
- `files` no `package.json` decide o que entra no tarball: teste com `npm pack --dry-run`
