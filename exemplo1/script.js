let nome = prompt("Digite seu nome:");
localStorage.setItem("nome", nome);

const nomeArmazenado = localStorage.getItem("nome");
console.log("Nome armazenado:", nomeArmazenado);

const textoNome = document.querySelector('p');
if (textoNome) {
    textoNome.innerHTML = nomeArmazenado;
}

const usuario = {
    nome: "João",
    idade: 30,
};

localStorage.setItem('usuario', JSON.stringify(usuario));

const usuarioArmazenado = JSON.parse(localStorage.getItem('usuario'));
console.log(usuarioArmazenado);

const textoUsuario = document.getElementById('usuario');

if (textoUsuario && usuarioArmazenado) {
    textoUsuario.innerHTML = `Nome Usuario: ${usuarioArmazenado.nome} | Idade Usuario: ${usuarioArmazenado.idade}`;
}

const deletarNome = document.getElementById('deletar-nome');

if (deletarNome) {
    deletarNome.addEventListener('click', () => {
        localStorage.removeItem('nome');
        location.reload();
    });
}