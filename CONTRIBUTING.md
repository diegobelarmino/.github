# Contribuindo

Este é o padrão herdado por todos os repositórios da conta que não tenham
`CONTRIBUTING.md` próprio.

## Antes de abrir um PR

1. Descreva o problema na issue antes de mudanças grandes de API
2. Rode os testes e o lint do projeto (estão no README)
3. Um PR = uma mudança. Refatoração e feature em PRs separados
4. Se mudou comportamento, atualize README e CHANGELOG

## Commits

Mensagem curta no imperativo, com prefixo quando ajudar:

```text
feat: adiciona criterio de peso minimo
fix: corrige contagem de caixas usadas
docs: explica formato do CSV
ci: roda testes no windows
```

## Estilo

- Código, comentários e documentação em português
- Nomes de código em português quando o domínio é em português (`Peca`, `Armazem`)
- Type hints em código público
- Sem dependência nova sem justificativa

## Licença

Ao contribuir você concorda que a contribuição é licenciada sob a licença do
repositório (MIT por padrão).
