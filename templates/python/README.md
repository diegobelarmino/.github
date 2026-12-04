# Notebooks e dados

.gitignore para projeto de análise/desafio com Jupyter.

```gitignore
.venv/
__pycache__/
.ipynb_checkpoints/
output/
*.png
!docs/*.png
.env
.DS_Store
```

Regra: dado de entrada fica versionado (se for pequeno e público); artefato gerado
(`output/`, gráficos, `.parquet`) não entra no repositório.
