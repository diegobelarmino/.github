# .github

Hub de padrões da conta [@diegobelarmino](https://github.com/diegobelarmino).

Os arquivos na raiz deste repositório são **herdados automaticamente** por todos os
repositórios que não têm versão própria: templates de issue, template de PR,
`CONTRIBUTING.md`, `SECURITY.md` e código de conduta. Mudou aqui, mudou em todo lugar.

## O que tem aqui

```text
.github/
├── AUDIT.md                    # checklist de organização (o padrão)
├── CONTRIBUTING.md             # padrão herdado
├── SECURITY.md                 # padrão herdado
├── CODE_OF_CONDUCT.md          # padrão herdado
├── ISSUE_TEMPLATE/             # padrão herdado
├── PULL_REQUEST_TEMPLATE.md    # padrão herdado
└── templates/                  # arquivos para copiar em projetos novos
    ├── python/                 # pyproject.toml + CI
    └── npm/                    # package.json + workflow de publicação
```

## Repositórios

| Repositório | O que é | Publicado |
| --- | --- | --- |
| [inspecao](https://github.com/diegobelarmino/inspecao) | Inspeção de peças com regras declarativas | [PyPI](https://pypi.org/project/inspecao/) |
| [actus-api](https://github.com/diegobelarmino/actus-api) | Monorepo de pacotes WhatsApp (sessão, envio, mock, foto) | npm (pendente) |
| [trabalho-unifecaf](https://github.com/diegobelarmino/trabalho-unifecaf) | App Flask + MySQL de qualidade e armazenamento | — |
| [estatistica-para-devs](https://github.com/diegobelarmino/estatistica-para-devs) | Desafio de estatística com Pandas e Matplotlib | — |
| [eda-netflix-top10](https://github.com/diegobelarmino/eda-netflix-top10) | EDA reprodutível do Netflix Daily Top 10 | — |
| [ml-vendas-scikit](https://github.com/diegobelarmino/ml-vendas-scikit) | Previsão de vendas com baselines e validação temporal | — |
| [naive-bayes-diabetes](https://github.com/diegobelarmino/naive-bayes-diabetes) | Diabetes com Naive Bayes, validação agrupada e limiar clínico | — |
| [regressao-logistica-pulsares](https://github.com/diegobelarmino/regressao-logistica-pulsares) | Pulsares com regressão logística, calibração e limiar | — |
| [ml-irrigacao](https://github.com/diegobelarmino/ml-irrigacao) | Irrigação agrícola: regressão linear, resíduos e normalidade | — |
| [ml-aluguel](https://github.com/diegobelarmino/ml-aluguel) | Predição de aluguel com regressão múltipla e inferência | — |
| [regressao-polinomial-vendas](https://github.com/diegobelarmino/regressao-polinomial-vendas) | Receita de vendas com regressão polinomial, API e Streamlit | — |
| [arvore-decisao-fraudes](https://github.com/diegobelarmino/arvore-decisao-fraudes) | Fraudes com árvore de decisão: custo, capacidade de revisão e limite do sinal | — |
| [diegobelarmino](https://github.com/diegobelarmino/diegobelarmino) | README de perfil | — |

## Estrutura padrão

**Biblioteca / pacote**

```text
src/<pacote>/     código importável
tests/            testes espelhando os módulos
docs/             documentação longa (opcional)
.github/          CI, templates, dependabot
pyproject.toml    ou package.json
README.md  LICENSE  CHANGELOG.md  CONTRIBUTING.md  SECURITY.md  AGENTS.md
```

**Aplicação**

```text
app/              código da aplicação
templates/  static/   (quando web)
tests/
deploy/           configuração de servidor (nginx, systemd, docker)
requirements.txt  ou package.json
```

**Script / desafio**

```text
src/              scripts organizados por assunto
data/             entradas (nunca dados sensíveis)
output/           artefatos gerados (normalmente no .gitignore)
README.md  LICENSE  requirements.txt
```

## Auditoria

O checklist completo está em [AUDIT.md](AUDIT.md). A ideia é que ela seja chata de
rodar à mão: o que é automático fica na CI, o que é estrutural é revisado de tempos
em tempos.

Para auditar agora, peça ao agente:

> audite meus repositórios seguindo o AUDIT.md do .github
