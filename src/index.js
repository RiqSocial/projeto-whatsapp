const express = require('express');
const app = express();

const fluxoRotas = require('./rotas/fluxoRotas');
const etapaRotas = require('./rotas/etapaRotas');
const client = require('./servicos/whatsappServico'); // inicia o WhatsApp

app.use(express.json());

// Rotas
app.use('/fluxos', fluxoRotas);
app.use('/etapas', etapaRotas);

app.listen(3000, () => {
  console.log('🚀 Servidor rodando na porta 3000');
});
