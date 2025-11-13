const pool = require('../config/banco');

class Fluxo {
    static async criar(nome) {
        const resultado = await pool.query(
            'INSERT INTO fluxos (nome) VALUES ($1) RETURNING *', [nome]
        );
        return resultado.rows[0];
    }

    static async listar() {
        const resultado = await pool.query('SELECT * FROM fluxos');
        return resultado.rows;
    }
}

module.exports = Fluxo;