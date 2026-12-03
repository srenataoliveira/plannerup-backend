require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// 1. Conexão MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Erro MongoDB:', err));

// 2. Modelo
const Item = mongoose.model('Item', new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: String
}, { timestamps: true }));

// 3. Rotas API CRUD
app.get('/itens', async (req, res) => res.json(await Item.find().sort({ createdAt: -1 })));
app.post('/itens', async (req, res) => res.status(201).json(await Item.create(req.body)));
app.put('/itens/:id', async (req, res) => res.json(await Item.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete('/itens/:id', async (req, res) => { await Item.findByIdAndDelete(req.params.id); res.json({ ok: true }); });

// 4. Tela Web integrada (sem precisar de Expo)
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PlannerUp EPFV</title>
  <style>
    body { font-family: sans-serif; max-width: 600px; margin: 30px auto; padding: 0 16px; background: #f4f4f5; }
    .card { background: #fff; padding: 14px; border-radius: 8px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.1); }
    input { width: 100%; box-sizing: border-box; padding: 10px; margin-bottom: 8px; border: 1px solid #ccc; border-radius: 6px; }
    button { padding: 8px 14px; border: none; border-radius: 6px; color: #fff; cursor: pointer; font-weight: bold; }
    .save { background: #2563eb; } .edit { background: #d97706; } .del { background: #dc2626; } .cancel { background: #71717a; }
    .item { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  </style>
</head>
<body>
  <h2>PlannerUp EPFV</h2>
  <div class="card">
    <input id="titulo" placeholder="Título" />
    <input id="descricao" placeholder="Descrição" />
    <button class="save" id="btnSalvar" onclick="salvar()">Cadastrar</button>
    <button class="cancel" id="btnCancelar" onclick="cancelar()" style="display:none">Cancelar</button>
  </div>
  <div id="lista"></div>

  <script>
    let editId = null;
    async function carregar() {
      const res = await fetch('/itens');
      const itens = await res.json();
      document.getElementById('lista').innerHTML = itens.map(i => \`
        <div class="card item">
          <div><strong>\${i.titulo}</strong><br><small>\${i.descricao || ''}</small></div>
          <div>
            <button class="edit" onclick="editar('\${i._id}', '\${i.titulo.replace(/'/g, "\\\\'")}', '\${(i.descricao||'').replace(/'/g, "\\\\'")}')">Editar</button>
            <button class="del" onclick="excluir('\${i._id}')">Excluir</button>
          </div>
        </div>\`).join('');
    }
    async function salvar() {
      const titulo = document.getElementById('titulo').value.trim();
      const descricao = document.getElementById('descricao').value.trim();
      if (!titulo) return alert('Informe um título');
      await fetch(editId ? '/itens/' + editId : '/itens', {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, descricao })
      });
      cancelar(); carregar();
    }
    function editar(id, t, d) {
      editId = id;
      document.getElementById('titulo').value = t;
      document.getElementById('descricao').value = d;
      document.getElementById('btnSalvar').innerText = 'Salvar edição';
      document.getElementById('btnCancelar').style.display = 'inline-block';
    }
    function cancelar() {
      editId = null;
      document.getElementById('titulo').value = '';
      document.getElementById('descricao').value = '';
      document.getElementById('btnSalvar').innerText = 'Cadastrar';
      document.getElementById('btnCancelar').style.display = 'none';
    }
    async function excluir(id) {
      await fetch('/itens/' + id, { method: 'DELETE' });
      if (editId === id) cancelar();
      carregar();
    }
    carregar();
  </script>
</body>
</html>`);
});

app.listen(3000, () => console.log('Rodando em http://localhost:3000'));