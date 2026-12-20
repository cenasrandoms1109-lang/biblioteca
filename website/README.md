# Site da Biblioteca

Site feito com [Docusaurus](https://docusaurus.io/) que divulga a aplicação de gestão de biblioteca do projeto da UC Ambientes de Desenvolvimento Colaborativo.

## Requisitos

- Node.js 18 ou superior

## Desenvolvimento

Todos os comandos correm dentro da pasta `website/`.

```bash
npm install
npm start
```

O site abre em `http://localhost:3000` e atualiza sozinho quando se guardam alterações.

## Build

```bash
npm run build
```

Gera o site estático na pasta `build/`. Para o ver localmente: `npm run serve`.

## Estrutura

```
website/
├── docs/        # páginas de documentação (funcionalidades, instalação, ...)
├── blog/        # posts do blog
├── src/pages/   # página inicial e página da equipa
├── static/      # imagens e ficheiros estáticos
└── docusaurus.config.js
```

## Publicação

Com o GitHub Pages ativo no repositório:

```bash
GIT_USER=<utilizador GitHub com permissão de escrita> npm run deploy
```

Este comando faz o build e envia o resultado para a branch `gh-pages`.

## Fluxo de trabalho

Cada tarefa tem uma branch `feature/...` criada a partir da `develop`, e entra por pull request com revisão de outra pessoa. Só a `develop` vai para a `main`.