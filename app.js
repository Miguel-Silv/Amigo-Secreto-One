//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const amigos = [];

function adicionarAmigo() {
  const input = document.getElementById('amigo');
  const nome = input.value.trim();

  if (nome === '') {
    alert('Por favor, digite um nome!');
    return;
  }

  if (amigos.includes(nome)) {
    alert('Esse nome já foi adicionado!');
    input.value = '';
    return;
  }

  amigos.push(nome);
  atualizarLista();
  input.value = '';
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = '';

  amigos.forEach((nome) => {
    const li = document.createElement('li');
    li.textContent = nome;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Adicione pelo menos um nome antes de sortear!');
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * amigos.length);
  const nomeSorteado = amigos[indiceSorteado];

  mostrarResultado(nomeSorteado);
}

function mostrarResultado(nome) {
  const resultadoEl = document.getElementById('resultado');
  resultadoEl.innerHTML = `O nome sorteado foi: <strong>${nome}</strong>`;
}
