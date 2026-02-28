# Dashboard Application (Portfolio Project)

Este repositório contém um aplicativo de dashboard desenvolvido com Angular v21 para fins de portfólio. O objetivo é demonstrar conhecimentos práticos em:

- Estrutura modular com **feature modules** e carregamento lazy
- Componentes **standalone** e arquitetura baseada em sinais
- Autenticação simples (login/logout) com **guards** e **interceptors**
- Layout responsivo usando **Angular Material** (sidenav, toolbar, formulários)
- CRUD completo de usuários com **Reactive Forms** e **HttpClient**
- Visualização de métricas e gráfico usando **Chart.js**
- Roteamento protegido e navegação dinâmica

## Como usar

1. Clone o repositório:
   ```bash
   git clone <url-do-repo>
   cd dashboard
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```
4. Acesse `http://localhost:4200` e faça login com `admin@email.com` / `123`.

## Estrutura-chave

- `src/app/core` — serviços, guardas e interceptors globais
- `src/app/features` — módulos `auth`, `dashboard` e `users`
- `src/app/layout` — componente `Shell` com interface Material
- `src/app/shared/material.module.ts` — centraliza importações do Angular Material

## Testes

Alguns testes unitários básicos foram gerados pelo CLI e podem ser executados com:

```bash
npm test
```

Eles servem como ponto de partida para ampliar a cobertura.

---

Esse projeto é perfeito para mostrar em um portfólio ou servir como base para aplicações corporativas. Sinta-se à vontade para editar e personalizar.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
