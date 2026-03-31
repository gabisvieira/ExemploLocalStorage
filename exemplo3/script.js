const input = document.getElementById('task-input');
const botao = document.getElementById('add-task');
const lista = document.getElementById('task-list');

let tarefas = [];

function atualizarLista() {
    lista.innerHTML = '';

    tarefas.forEach(tarefa => {
        let itemTarefa = document.createElement('li');
        itemTarefa.innerHTML = tarefa;
        lista.appendChild(itemTarefa);
    });
}

botao.addEventListener('click', () => {
    const tarefa = input.value.trim();

    if (tarefa === '') return; 
    tarefas.push(tarefa); 
    atualizarLista(); 

    input.value = ''; 
});