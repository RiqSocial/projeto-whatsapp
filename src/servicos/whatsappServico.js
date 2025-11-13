const client = require('../config/whatsapp');
const pool = require('../config/banco');

client.on('message', async msg => {
    const telefone = msg.from;

    // Verifica se já existe conversa para esse usuário
    let conversa = await pool.query(
        'SELECT * FROM conversas_usuarios WHERE telefone_usuario = $1',
        [telefone]
    );

    if (conversa.rows.length === 0) {
        // Se não existe, inicia no fluxo 1 e etapa 1
        await pool.query(
            'INSERT INTO conversas_usuarios (telefone_usuario, fluxo_id, etapa_atual) VALUES ($1, $2, $3)',
            [telefone, 1, 1]
        );
        conversa = await pool.query(
            'SELECT * FROM conversas_usuarios WHERE telefone_usuario = $1',
            [telefone]
        );
    }

    const { fluxo_id, etapa_atual } = conversa.rows[0];

    // Busca a etapa atual no banco
    const etapa = await pool.query(
        'SELECT * FROM etapas WHERE fluxo_id = $1 AND ordem = $2',
        [fluxo_id, etapa_atual]
    );

    if (etapa.rows.length > 0) {
        const etapaAtual = etapa.rows[0];

        // Verifica se a resposta do usuário bate com a esperada
        if (!etapaAtual.resposta_esperada || msg.body === etapaAtual.resposta_esperada) {
            // Avança para próxima etapa
            const proximaEtapa = etapa_atual + 1;

            await pool.query(
                'UPDATE conversas_usuarios SET etapa_atual = $1, atualizado_em = NOW() WHERE telefone_usuario = $2',
                [proximaEtapa, telefone]
            );

            // Busca próxima etapa
            const etapaSeguinte = await pool.query(
                'SELECT * FROM etapas WHERE fluxo_id = $1 AND ordem = $2',
                [fluxo_id, proximaEtapa]
            );

            if (etapaSeguinte.rows.length > 0) {
                setTimeout(() => {
                    client.sendMessage(telefone, etapaSeguinte.rows[0].texto_mensagem);
                }, etapaSeguinte.rows[0].atraso_segundos * 1000);
            } else {
                client.sendMessage(telefone, '🎉 Fluxo concluído!');
            }
        } else {
            client.sendMessage(telefone, '❌ Resposta incorreta ou fora de ordem. Tente novamente.');
        }
    }
});

module.exports = client;