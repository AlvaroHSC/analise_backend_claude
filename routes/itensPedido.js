const express = require('express');
const router = express.Router();
const ItemPedido = require('../models/ItemPedido');

router.get('/', async (req, res, next) => {
  try {
    const itens = await ItemPedido.findAll();
    res.json(itens);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await ItemPedido.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const item = await ItemPedido.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const item = await ItemPedido.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    await item.update(req.body);
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await ItemPedido.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    await item.destroy();
    res.json({ message: 'Item deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;