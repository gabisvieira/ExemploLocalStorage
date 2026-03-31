const body = document.querySelector('body');
const btnClaro = document.getElementById('light-mode');
const btnEscuro = document.getElementById('dark-mode');

function atualizarTema(tema) {
    if (tema === 'dark') {
        body.classList.add('dark');
    } else {
        body.classList.remove('dark');
    }

    localStorage.setItem('tema', tema);
}

const temaArmazenado = localStorage.getItem('tema') || 'light';
atualizarTema(temaArmazenado);

btnClaro.addEventListener('click', () => atualizarTema('light'));
btnEscuro.addEventListener('click', () => atualizarTema('dark'));

window.addEventListener('storage', (event) => {
    if (event.key === 'tema') {
        atualizarTema(event.newValue);
    }
});