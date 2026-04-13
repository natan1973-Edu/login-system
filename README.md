# Sistema de Login (Node.js + Express + SQLite)

Projeto completo de autenticacao com:
- Cadastro de usuario (nome, email e senha)
- Senha criptografada com bcrypt
- Login com validacao
- Sessao de usuario logado com `express-session`
- Arquitetura organizada (`routes`, `controllers`, `models`)
- Frontend simples com HTML, CSS e JavaScript

## Estrutura

```
login-system/
|-- database/
|-- public/
|   |-- index.html
|   |-- style.css
|   `-- script.js
|-- src/
|   |-- config/
|   |   `-- database.js
|   |-- controllers/
|   |   `-- authController.js
|   |-- middlewares/
|   |   `-- authMiddleware.js
|   |-- models/
|   |   `-- userModel.js
|   |-- routes/
|   |   `-- authRoutes.js
|   |-- app.js
|   `-- server.js
|-- .env.example
|-- .gitignore
|-- package.json
`-- README.md
```

## Como rodar

1. Garanta Node.js 18+ instalado (npm incluso).

Se no terminal aparecer "npm nao reconhecido", instale/reinstale Node.js e abra um novo terminal.

2. Instale as dependencias:

```bash
npm install
```

3. Crie o arquivo `.env` (pode copiar do exemplo):

```bash
copy .env.example .env
```

4. Inicie o servidor:

```bash
npm start
```

5. Abra no navegador:

[http://localhost:3000](http://localhost:3000)

## Endpoints da API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me` (rota protegida)

## Observacao

O armazenamento de sessao usa o `MemoryStore` padrao do `express-session`, ideal para desenvolvimento local. Para producao, use um store persistente (Redis, banco, etc.).
