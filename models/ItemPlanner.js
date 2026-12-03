const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descricao: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ItemPlanner', itemSchema);