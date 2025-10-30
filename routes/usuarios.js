const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// SELECT - Listar todos
router.get('/', async (req, res, next) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
});

// SELECT - Buscar por ID
router.get('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    res.json(usuario);
  } catch (error) {
    next(error);
  }
});

// INSERT - Criar novo
router.post('/', async (req, res, next) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
});

// UPDATE - Atualizar
router.put('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    await usuario.update(req.body);
    res.json(usuario);
  } catch (error) {
    next(error);
  }
});

// DELETE - Deletar
router.delete('/:id', async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    await usuario.destroy();
    res.json({ message: 'Usuário deletado com sucesso' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;