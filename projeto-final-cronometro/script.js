

const visor = document.getElementById('visor');               
const btnIniciar = document.getElementById('btn-iniciar');     
const btnPausar = document.getElementById('btn-pausar');       
const btnParar = document.getElementById('btn-parar');         
const listaParadas = document.getElementById('lista-paradas'); 


let intervalo = null;  
let tempoInicio = 0;    
let tempoAcumulado = 0; 
let rodando = false;    
let paradas = [];       


function formatarTempo(milissegundos) {
  
    const totalSegundos = Math.floor(milissegundos / 1000);


    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

  
    let h = horas;
    if (horas < 10) {
        h = '0' + horas;
    }

    let m = minutos;
    if (minutos < 10) {
        m = '0' + minutos;
    }

    let s = segundos;
    if (segundos < 10) {
        s = '0' + segundos;
    }

    return h + ':' + m + ':' + s; 
}


function iniciarCronometro() {
    if (rodando === true) {
        return;
    }
    rodando = true;
    tempoInicio = Date.now();
    intervalo = setInterval(function () {
      
        const tempoAtual = (Date.now() - tempoInicio) + tempoAcumulado;
        visor.textContent = formatarTempo(tempoAtual); 
    }, 100);
}

function pausarCronometro() {
    if (rodando === false) {
        return;
    }

    rodando = false;
    clearInterval(intervalo); 


    tempoAcumulado = (Date.now() - tempoInicio) + tempoAcumulado;

    paradas.push(formatarTempo(tempoAcumulado));
    atualizarListaParadas(); 
}

function zerarCronometro() {
    rodando = false;
    clearInterval(intervalo);

    tempoInicio = 0;
    tempoAcumulado = 0;
    paradas = [];

    visor.textContent = '00:00:00';
    listaParadas.innerHTML = '';
}

function atualizarListaParadas() {
    listaParadas.innerHTML = ''; 

    for (let i = 0; i < paradas.length; i++) {
        listaParadas.innerHTML += '<li>' + (i + 1) + '. ' + paradas[i] + '</li>';
    }
}

btnIniciar.addEventListener('click', iniciarCronometro);
btnPausar.addEventListener('click', pausarCronometro);
btnParar.addEventListener('click', zerarCronometro);


document.addEventListener('keydown', function (event) {
   
    const tecla = event.key.toLowerCase();

    if (tecla === 'i') {
        iniciarCronometro();
    } else if (tecla === 'p') {
        pausarCronometro();
    } else if (tecla === 'z') {
        zerarCronometro();
    }
});

