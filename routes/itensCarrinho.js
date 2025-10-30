const express = require('express');
const router = express.Router();
const ItemCarrinho = require('../models/ItemCarrinho');

router.get('/', async (req, res, next) => {
  try {
    const itens = await ItemCarrinho.findAll();
    res.json(itens);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await ItemCarrinho.findByPk(req.params.id);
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
    const item = await ItemCarrinho.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const item = await ItemCarrinho.findByPk(req.params.id);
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
    const item = await ItemCarrinho.findByPk(req.params.id);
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