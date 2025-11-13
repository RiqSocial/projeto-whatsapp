const pool = require('../config/banco');

class Etapa {
    static async criar(fluxoId, ordem, textoMensagem, respostaEsperada, atrasoSegundos) {
        const resultado = await pool.query(
            `INSERT INTO etapas (fluxo_id, ordem, texto_mensagem, resposta_esperada, atraso_segundos)
            VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [fluxoId, ordem, textoMensagem, respostaEsperada, atrasoSegundos]
        );
        return resultado.rows[0];
    }

    static async listarPorFluxo(fluxoId) {
        const resultado = await pool.query(
            'SELECT * FROM etapas WHERE fluxo_id = $1 ORDER BY ordem ASC',
            [fluxoId]
        );
        return resultado.rows;
    }
}

module.exports = Etapa;