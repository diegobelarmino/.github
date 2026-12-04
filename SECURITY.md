# Segurança

## Reportando

Não abra issue pública para falha de segurança. Use o canal privado:

- GitHub Security Advisories: aba **Security** do repositório → **Report a vulnerability**
- Ou contato direto pelo e-mail do perfil

Inclua versão afetada, ambiente, passos para reproduzir e impacto.

Retorno em até 7 dias. Falha confirmada é corrigida e divulgada com crédito,
salvo pedido de anonimato.

## Escopo

A maioria dos projetos desta conta não faz rede e não executa código de terceiros.
Os pontos que merecem atenção:

- segredos em variáveis de ambiente, nunca em arquivo versionado
- entradas externas (CSV, JSON, formulário) tratadas como hostis
- dependências desatualizadas: veja o Dependabot
