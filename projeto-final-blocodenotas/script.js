
const listaNotas = document.getElementById('listaNotas');
const inputTitulo = document.getElementById('inputTitulo');
const inputConteudo = document.getElementById('inputConteudo');
const btnNovaNota = document.getElementById('btnNovaNota');
const btnSalvar = document.getElementById('btnSalvar');
const btnExcluir = document.getElementById('btnExcluir');


class Nota {
    constructor(id, titulo, conteudo, data) {
        this.id = id;
        this.titulo = titulo;
        this.conteudo = conteudo;
        this.data = data;
    }
}


let notas = JSON.parse(localStorage.getItem('blocoNotas')) || [];

let idNotaAtual = null;


function salvarNoLocalStorage() {
    localStorage.setItem('blocoNotas', JSON.stringify(notas));
}

function listarNotas() {
    listaNotas.innerHTML = '';

    for (let i = 0; i < notas.length; i++) {
        const nota = notas[i];
        const li = document.createElement('li');


        if (nota.id === idNotaAtual) {
            li.classList.add('ativa');
        }

        li.innerHTML = `
            <div class="nota-titulo-item">${nota.titulo}</div>
            <div class="nota-data-item">${nota.data}</div>
        `;

   
        li.addEventListener('click', () => abrirNota(nota.id));

        listaNotas.appendChild(li);
    }
}

function abrirNota(id) {
    const notaEncontrada = notas.find(n => n.id === id);

    if (notaEncontrada) {
        idNotaAtual = notaEncontrada.id;
        inputTitulo.value = notaEncontrada.titulo;
        inputConteudo.value = notaEncontrada.conteudo;
        btnExcluir.style.display = 'inline-block'; 
        listarNotas(); 
    }
}


function prepararNovaNota() {
    idNotaAtual = null;
    inputTitulo.value = '';
    inputConteudo.value = '';
    btnExcluir.style.display = 'none'; 
    inputTitulo.focus();
    listarNotas();
}

function salvarNota() {
    const titulo = inputTitulo.value.trim();
    const conteudo = inputConteudo.value.trim();

    if (titulo === '' || conteudo === '') {
        alert('Preencha o título e o conteúdo da nota!');
        return;
    }

    const dataAtual = new Date().toLocaleString('pt-BR');

    if (idNotaAtual === null) {
        const novaNota = new Nota(Date.now(), titulo, conteudo, dataAtual);
        notas.push(novaNota);
        idNotaAtual = novaNota.id;
    } else {
  
        const notaExistente = notas.find(n => n.id === idNotaAtual);
        if (notaExistente) {
            notaExistente.titulo = titulo;
            notaExistente.conteudo = conteudo;
            notaExistente.data = dataAtual;
        }
    }

    salvarNoLocalStorage();
    listarNotas();
    btnExcluir.style.display = 'inline-block';
}

function excluirNota() {
    if (idNotaAtual === null) return;


    const confirmou = confirm('Tem certeza que deseja excluir esta nota?');

    if (confirmou) {
        notas = notas.filter(n => n.id !== idNotaAtual);
        salvarNoLocalStorage();
        prepararNovaNota();
    }
}

btnNovaNota.addEventListener('click', prepararNovaNota);
btnSalvar.addEventListener('click', salvarNota);
btnExcluir.addEventListener('click', excluirNota);

window.addEventListener('load', listarNotas);