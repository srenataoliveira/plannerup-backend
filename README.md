# PlannerUp EPFV - Backend

API REST em Node.js, Express e Mongoose conectada ao MongoDB (tambem serve interface web na porta 3000).

## Como executar

1. Instale as dependencias:
   npm install

2. Configure o arquivo .env com base no .env.example:
   MONGO_URI=sua_string_de_conexao_mongodb
   PORT=3000

3. Inicie o servidor:
   npm run dev

A API fica disponivel em http://localhost:3000.

## Rotas principais

- GET /itens
- POST /itens
- PUT /itens/:id
- DELETE /itens/:id
