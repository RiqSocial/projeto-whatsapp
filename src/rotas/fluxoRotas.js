const express = require('express');
const router = express.Router();
const Fluxo = require('../modelos/Fluxo');

router.post('/', async (req, res) => {
    const { nome } = req.body;
    const fluxo = await Fluxo.criar(nome);
    res.json(fluxo);
});

router.get('/', async (req, res) => {
    const fluxos = await Fluxo.listar();
    res.json(fluxos);
});

module.exports = router;