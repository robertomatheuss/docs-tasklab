---
sidebar_position: 1
title: Conheça o TaskLab
description: Visão geral da aplicação didática de tarefas.
---

![Símbolo do TaskLab](../static/img/tasklab.svg)

O **TaskLab** é uma aplicação web local para cadastrar e consultar tarefas. Foi criada como ambiente didático para experimentar testes de ponta a ponta com Cucumber.js e Playwright.

:::info[Para quem é este guia?]
Pessoas que querem experimentar a aplicação podem começar pela [instalação](./guia/instalacao.mdx). Desenvolvedores podem consultar a [arquitetura](./arquitetura/visao-geral.md).
:::

## O que o sistema faz

- Cadastra uma tarefa com título preenchido e mostra uma confirmação.
- Lista os títulos cadastrados e mostra a quantidade de tarefas.
- Rejeita o envio de um título vazio ou composto apenas de espaços.

:::warning[Dados temporários]
As tarefas ficam na memória do servidor. Elas continuam após recarregar a página enquanto o servidor estiver ativo, mas são perdidas ao encerrá-lo.
:::

O aplicativo não possui banco de dados, autenticação, edição ou exclusão de tarefas nesta versão. Para praticar, siga os [primeiros passos](./guia/primeiros-passos.md).
