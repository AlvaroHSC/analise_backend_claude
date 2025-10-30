const express = require('express');
const router = express.Router();
const Pagamento = require('../models/Pagamento');

router.get('/', async (req, res, next) => {
  try {
    const pagamentos = await Pagamento.findAll();
    res.json(pagamentos);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.json(pagamento);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const pagamento = await Pagamento.create(req.body);
    res.status(201).json(pagamento);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    await pagamento.update(req.body);
    res.json(pagamento);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id);
    if (!pagamento) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    await pagamento.destroy();
    res.json({ message: 'Pagamento deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;