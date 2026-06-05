const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista');

async function carregarColaboradores() {

    const resposta =
        await fetch('http://localhost:3000/colaboradores');

    const colaboradores =
        await resposta.json();

    lista.innerHTML = '';

    colaboradores.forEach(colaborador => {

        lista.innerHTML += `
            <li>
                <strong>${colaborador.nome_completo}</strong>
                <br>
                Cargo: ${colaborador.cargo}
                <br>
                Setor: ${colaborador.setor}
            </li>
        `;
    });
}

carregarColaboradores();

formulario.addEventListener('submit', async (e) => {

    e.preventDefault();

    const colaborador = {

        nome_completo: document.getElementById('nome').value,
        idade: document.getElementById('idade').value,
        cargo: document.getElementById('cargo').value,
        salario: document.getElementById('salario').value,
        tempo_empresa: document.getElementById('tempo').value,
        data_admissao: document.getElementById('admissao').value,
        setor: document.getElementById('setor').value,
        status: document.getElementById('status').value
    };

    await fetch('http://localhost:3000/colaboradores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(colaborador)
    });

    formulario.reset();
    carregarColaboradores();
});