const input = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const lista = document.getElementById('lista');
const btnTema = document.getElementById('tema');
const btnTodas = document.getElementById('todas');
const btnPendentes = document.getElementById('pendentes');
const btnConcluidas = document.getElementById('concluidas');

let filtro = 'todas';

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

let nome = localStorage.getItem('nome');

if (!nome || nome.trim() === '') {
    nome = prompt("Digite seu nome:");

    while (!nome || nome.trim() === '') {
        nome = prompt("Nome inválido, digite novamente:");
    }

    localStorage.setItem('nome', nome);
}

const h2 = document.createElement('h2');
h2.innerText = `Olá, ${nome}`;
document.querySelector('header').appendChild(h2);

function atualizarTema() {
    document.body.classList.toggle('dark');
    localStorage.setItem('tema', document.body.classList.contains('dark') ? 'dark' : 'light');
}

if (localStorage.getItem('tema') === 'dark') {
    document.body.classList.add('dark');
}

btnTema.addEventListener('click', atualizarTema);

function salvar() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function mostrar() {
    lista.innerHTML = '';

    let tarefasFiltradas = tarefas;

    if (filtro === 'pendentes') {
        tarefasFiltradas = tarefas.filter(t => !t.concluida);
    } else if (filtro === 'concluidas') {
        tarefasFiltradas = tarefas.filter(t => t.concluida);
    }

    tarefasFiltradas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.innerText = tarefa.texto;

        if (tarefa.concluida) {
            li.classList.add('concluida');
        }

        li.addEventListener('click', () => {
            tarefa.concluida = !tarefa.concluida;
            salvar();
            mostrar();
        });

        const btnRemover = document.createElement('button');
        btnRemover.innerText = '❌';

        btnRemover.addEventListener('click', (e) => {
            e.stopPropagation();
            tarefas.splice(index, 1);
            salvar();
            mostrar();
        });

        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

btnAdicionar.addEventListener('click', () => {
    const texto = input.value.trim();

    if (texto === '') return;

    tarefas.push({ texto: texto, concluida: false });

    salvar();
    mostrar();

    input.value = '';
});

btnTodas.addEventListener('click', () => {
    filtro = 'todas';
    mostrar();
});

btnPendentes.addEventListener('click', () => {
    filtro = 'pendentes';
    mostrar();
});

btnConcluidas.addEventListener('click', () => {
    filtro = 'concluidas';
    mostrar();
});

mostrar();