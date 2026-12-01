---
sidebar_position: 2
title: Dados e API
---
# Dados e API

Cada tarefa é um objeto mantido na memória do servidor.

| Campo | Tipo | Uso |
|---|---|---|
| `id` | número | Identificador atribuído no cadastro. |
| `titulo` | texto | Título da tarefa, sem espaços nas extremidades. |

| Método e rota | Comportamento |
|---|---|
| `GET /api/tarefas` | Retorna a lista atual de tarefas. |
| `POST /api/tarefas` | Recebe um título e cria a tarefa se for válido. |

```json title="Exemplo de entrada JSON"
{ "titulo": "Revisar documentação" }
```

O cadastro válido retorna HTTP 201; um título vazio retorna HTTP 400. Os dados se perdem ao encerrar o processo. Consulte também a [arquitetura](./visao-geral.md) e os [primeiros passos](../guia/primeiros-passos.md).
