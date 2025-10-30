const express = require('express');
const router = express.Router();
const Endereco = require('../models/Endereco');

router.get('/', async (req, res, next) => {
  try {
    const enderecos = await Endereco.findAll();
    res.json(enderecos);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const endereco = await Endereco.findByPk(req.params.id);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    res.json(endereco);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const endereco = await Endereco.create(req.body);
    res.status(201).json(endereco);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const endereco = await Endereco.findByPk(req.params.id);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    await endereco.update(req.body);
    res.json(endereco);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const endereco = await Endereco.findByPk(req.params.id);
    if (!endereco) {
      return res.status(404).json({ error: 'Endereço não encontrado' });
    }
    await endereco.destroy();
    res.json({ message: 'Endereço deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;