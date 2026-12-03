const express = require('express');
const router = express.Router();
const ItemPlanner = require('../models/ItemPlanner');

router.post('/', async (req, res) => {
  try {
    const { titulo, descricao } = req.body;
    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ error: 'Título é obrigatório' });
    }
    const criado = await ItemPlanner.create({ titulo, descricao });
    return res.status(201).json(criado);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao cadastrar item' });
  }
});

router.get('/', async (req, res) => {
  try {
    const itens = await ItemPlanner.find().sort({ createdAt: -1 });
    return res.json(itens);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar itens' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { titulo, descricao } = req.body;
    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ error: 'Título é obrigatório' });
    }
    const atualizado = await ItemPlanner.findByIdAndUpdate(
      req.params.id,
      { titulo, descricao },
      { new: true, runValidators: true }
    );
    if (!atualizado) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    return res.json(atualizado);
  } catch (error) {
    return res.status(400).json({ error: 'Erro ao atualizar item' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const removido = await ItemPlanner.findByIdAndDelete(req.params.id);
    if (!removido) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    return res.json({ message: 'Item excluído com sucesso' });
  } catch (error) {
    return res.status(400).json({ error: 'Erro ao excluir item' });
  }
});

module.exports = router;