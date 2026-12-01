---
sidebar_position: 3
title: Testes automatizados
---
# Testes automatizados

O projeto usa Cucumber.js para interpretar cenários Gherkin e Playwright para controlar o Chromium. Existem dois cenários: cadastro válido e rejeição de título vazio. Cada cenário inicia um servidor e um navegador próprios.

```bash title="Instalar navegador e executar testes" {2}
npx playwright install chromium
npm test
```

O relatório é gerado em `relatorios/`. O fluxo exercita a interface, a API local e a memória do servidor; não comprova persistência após reinício, segurança geral ou desempenho. Um teste negativo aprovado significa que o sistema recusou a entrada inválida como esperado.

:::info[Referências]
Confira o [repositório do TaskLab](https://github.com/ZeNeto1/cucumber-e2e-ifal) e a [documentação do Playwright](https://playwright.dev/docs/library).
:::
