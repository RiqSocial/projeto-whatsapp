const express = require('express');
const router = express.Router();
const Etapa = require('../modelos/Etapa');

router.post('/', async (req, res) => {
    const { fluxoId, ordem, textoMensagem, respostaEsperada, atrasoSegundos } = req.body;
    const etapa = await Etapa.criar(fluxoId, ordem, textoMensagem, respostaEsperada, atrasoSegundos);
    res.json(etapa);
});

router.get('/:fluxoId', async (req, res) => {
    const etapas = await Etapa.listarPorFluxo(req.params.fluxoId);
    res.json(etapas);
});

module.exports = router;