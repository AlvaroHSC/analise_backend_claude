const express = require('express');
const router = express.Router();
const Carrinho = require('../models/Carrinho');

router.get('/', async (req, res, next) => {
  try {
    const carrinhos = await Carrinho.findAll();
    res.json(carrinhos);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const carrinho = await Carrinho.findByPk(req.params.id);
    if (!carrinho) {
      return res.status(404).json({ error: 'Carrinho não encontrado' });
    }
    res.json(carrinho);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const carrinho = await Carrinho.create(req.body);
    res.status(201).json(carrinho);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const carrinho = await Carrinho.findByPk(req.params.id);
    if (!carrinho) {
      return res.status(404).json({ error: 'Carrinho não encontrado' });
    }
    await carrinho.update(req.body);
    res.json(carrinho);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const carrinho = await Carrinho.findByPk(req.params.id);
    if (!carrinho) {
      return res.status(404).json({ error: 'Carrinho não encontrado' });
    }
    await carrinho.destroy();
    res.json({ message: 'Carrinho deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;