const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'empresa'
});

conexao.connect((erro) => {

    if (erro) {
        console.log('ERRO AO CONECTAR:');
        console.log(erro);
        return;
    }

    console.log('MySQL conectado com sucesso!');
});

module.exports = conexao;