const { Pool } = require('pg');

const pool = new Pool({
    user: 'bot_user',
    host: 'localhost',
    database: 'whatsapp_bot',
    password: 'senha_seguranca',
    port: 5432
});

module.exports = pool;