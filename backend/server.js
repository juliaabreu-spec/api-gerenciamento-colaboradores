const express = require('express');
const cors = require('cors');
const conexao = require('./database/conexao');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/colaboradores', (req, res) => {

    conexao.query(
        'SELECT * FROM colaboradores',
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);
        }
    );

});

app.post('/colaboradores', (req, res) => {

    const {
        nome_completo,
        idade,
        cargo,
        salario,
        tempo_empresa,
        data_admissao,
        setor,
        status
    } = req.body;

    const sql = `
    INSERT INTO colaboradores
    (
        nome_completo,
        idade,
        cargo,
        salario,
        tempo_empresa,
        data_admissao,
        setor,
        status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [
            nome_completo,
            idade,
            cargo,
            salario,
            tempo_empresa,
            data_admissao,
            setor,
            status
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: 'Colaborador cadastrado'
            });
        }
    );

});

app.put('/colaboradores/:id', (req, res) => {

    const { id } = req.params;

    const {
        nome_completo,
        idade,
        cargo,
        salario,
        tempo_empresa,
        data_admissao,
        setor,
        status
    } = req.body;

    const sql = `
    UPDATE colaboradores
    SET
        nome_completo=?,
        idade=?,
        cargo=?,
        salario=?,
        tempo_empresa=?,
        data_admissao=?,
        setor=?,
        status=?
    WHERE id=?
    `;

    conexao.query(
        sql,
        [
            nome_completo,
            idade,
            cargo,
            salario,
            tempo_empresa,
            data_admissao,
            setor,
            status,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Colaborador atualizado'
            });
        }
    );

});

app.delete('/colaboradores/:id', (req, res) => {

    const { id } = req.params;

    conexao.query(
        'DELETE FROM colaboradores WHERE id=?',
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Colaborador removido'
            });
        }
    );

});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});