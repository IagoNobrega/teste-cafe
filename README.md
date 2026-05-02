# TestCafe Automation Project

Este projeto usa TestCafe para automatizar o site https://automationpratice.com.br.

## Estrutura do projeto

- `tests/pages/` — page objects para organizar seletores e ações da UI
- `tests/authentication.test.js` — casos de teste de login e cadastro
- `tests/ux-ui.test.js` — validações de UX/UI e navegação da home
- `.testcaferc.js` — configurações do TestCafe

## Comandos

- `npm install`
- `npm test`
- `npm run test:headless`

## Cenários cobertos

1. Login inválido exibe erro de validação
2. Cadastro completo exibe os campos do formulário
3. Fluxo de cadastro + login sem erro de validação
4. Navegação principal e elementos UX estão visíveis

## Como adicionar um novo teste

1. Crie um novo page object em `tests/pages/`
2. Adicione um arquivo `tests/*.test.js`
3. Rode `npm test`
