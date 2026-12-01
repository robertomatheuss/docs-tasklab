---
sidebar_position: 1
title: Visão geral da arquitetura
---
# Visão geral da arquitetura

O navegador carrega HTML, CSS e JavaScript. A página envia requisições HTTP ao servidor Node.js, que armazena as tarefas em uma lista na memória do processo.

```mermaid
flowchart LR
  U[Usuário] --> N[Navegador e interface]
  N -->|HTTP| A[API Node.js]
  A --> M[Lista em memória]
  M --> A
  A --> N
```

O servidor entrega os arquivos da interface e oferece rotas para consultar e cadastrar tarefas. A validação do título também ocorre no servidor. Leia o [modelo de dados](./modelo-de-dados.md) e os [testes](./testes.md).

:::warning[Escopo]
O diagrama representa o código atual: não há banco de dados ou serviço externo.
:::
