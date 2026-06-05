# API de Gerenciamento de Colaboradores

## Integrantes

- Efraim
- Julia Abreu
- Maria Luiza
- Grazielle

## Descrição do Sistema

Sistema desenvolvido para gerenciamento de colaboradores de uma empresa utilizando Node.js, Express e MySQL.

A aplicação permite realizar operações de cadastro, listagem, atualização e remoção de colaboradores através de uma API REST integrada ao banco de dados.

## Tecnologias Utilizadas

- Node.js
- Express
- MySQL
- HTML
- CSS
- JavaScript
- Postman

## Estrutura do Banco de Dados

Tabela: colaboradores

Campos:

- id
- nome_completo
- idade
- cargo
- salario
- tempo_empresa
- data_admissao
- setor
- status

## Funcionalidades

- Cadastro de colaboradores (POST)
- Listagem de colaboradores (GET)
- Atualização de colaboradores (PUT)
- Remoção de colaboradores (DELETE)

## Estrutura do Projeto

```text
projeto/
│
├── backend/
│   ├── database/
│   │   └── conexao.js
│   └── server.js
│
├── frontend/
│   └── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── package.json
└── README.md
```

## Instruções para Execução

1. Criar o banco de dados `empresa` no MySQL.
2. Criar a tabela `colaboradores`.
3. Inserir os registros iniciais.
4. Instalar as dependências:

```bash
npm install
```

5. Executar o servidor:

```bash
node backend/server.js
```

6. Abrir o arquivo `frontend/index.html`.

## Testes Realizados

As seguintes rotas foram testadas no Postman:

- GET /colaboradores
- POST /colaboradores
- PUT /colaboradores/:id
- DELETE /colaboradores/:id

## O que foi desenvolvido

- API REST completa
- Integração com banco de dados MySQL
- Operações CRUD
- Interface Frontend para cadastro e listagem
- Persistência de dados no banco
- Testes realizados utilizando Postman

## Observações

Todos os dados são armazenados no MySQL.

O sistema possui integração entre Frontend, Backend e Banco de Dados, atendendo aos requisitos propostos na atividade.