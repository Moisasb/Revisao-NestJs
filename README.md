# Revisão de NestJS — API de produtos

Projeto de estudo desenvolvido para revisar a estrutura de uma aplicação back-end com NestJS e TypeScript. O repositório contém uma API organizada por módulos e uma área de produtos com controller, service e DTOs.

## Objetivo

Praticar a separação de responsabilidades no NestJS: o controller recebe as requisições, o service concentra as operações e os DTOs definem o formato esperado dos dados.

## O que está implementado

- Aplicação criada com NestJS 11.
- Módulo de produtos separado da estrutura principal.
- Controller e service próprios para produtos.
- DTO para criação de produtos.
- DTO para atualização de produtos.
- Validação e transformação de dados com `class-validator` e `class-transformer`.
- Estrutura de testes unitários e de integração preparada com Jest.

## Organização principal

```text
src/
├── produtos/
│   ├── dto/
│   ├── produtos.controller.ts
│   ├── produtos.service.ts
│   └── produtos.module.ts
├── app.controller.ts
├── app.service.ts
├── app.module.ts
└── main.ts
test/
└── testes end-to-end
```

## Tecnologias

- TypeScript
- Node.js
- NestJS 11
- class-validator
- class-transformer
- Jest

## Como executar

Requisitos: Node.js e npm.

```bash
npm install
npm run start:dev
```

Para compilar:

```bash
npm run build
npm run start:prod
```

## Testes

```bash
npm run test
npm run test:e2e
npm run test:cov
```

## Aprendizados

O projeto reforça conceitos de arquitetura modular, injeção de dependência, DTOs, validação, controllers, services e testes no ecossistema NestJS.

## Repositório

[github.com/Moisasb/Revisao-NestJs](https://github.com/Moisasb/Revisao-NestJs)
