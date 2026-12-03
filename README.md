# PlannerUp EPFV - Backend

API REST desenvolvida com Node.js, Express e Mongoose integrada ao MongoDB para gerenciamento de itens do PlannerUp (tambem disponivel na porta `3000`).

## Tecnologias

- Node.js
- Express
- Mongoose
- dotenv
- CORS

## Como executar o projeto

1. Entre na pasta do projeto e instale as dependencias:

`npm install`

2. Crie um arquivo `.env` na raiz do backend com as variaveis de ambiente:

- `MONGO_URI=sua_string_de_conexao_mongodb`
- `PORT=3000`

3. Inicie o servidor em modo de desenvolvimento:

`npm run dev`

O servidor rodara em `http://localhost:3000`.

## Endpoints da API

| Metodo | Rota | Descricao |
| :--- | :--- | :--- |
| `GET` | `/itens` | Lista todos os itens cadastrados |
| `POST` | `/itens` | Cria um novo item |
| `PUT` | `/itens/:id` | Atualiza um item existente pelo `_id` |
| `DELETE` | `/itens/:id` | Remove um item pelo `_id` |
