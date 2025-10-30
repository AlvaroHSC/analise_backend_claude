const express = require('express');
const router = express.Router();
const ProdutoFornecedor = require('../models/ProdutoFornecedor');

router.get('/', async (req, res, next) => {
  try {
    const registros = await ProdutoFornecedor.findAll();
    res.json(registros);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const registro = await ProdutoFornecedor.create(req.body);
    res.status(201).json(registro);
  } catch (error) {
    next(error);
  }
});

router.delete('/:idProduto/:idFornecedor', async (req, res, next) => {
  try {
    const registro = await ProdutoFornecedor.findOne({
      where: {
        id_produto: req.params.idProduto,
        id_fornecedor: req.params.idFornecedor
      }
    });
    if (!registro) {
      return res.status(404).json({ error: 'Registro não encontrado' });
    }
    await registro.destroy();
    res.json({ message: 'Registro deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;