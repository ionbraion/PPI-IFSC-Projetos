
/*Criei uma constante visor que busca no HTML o elemento com ID=visor */ 
const visor = document.getElementById('visor');
/*Ele busca todos os <button> que estão dentro de .botoes e guarda em uma lista (NodeList) chamada botoes*/
const botoes = document.querySelectorAll('.botoes button');



// Guarda se o último botão apertado foi o '='
let acabouDeCalcular = false;
/*"O forEach percorre cada elemento <button> da lista botoes (chamando o item da vez de botao) 
e instala nele um sensor addEventListener que aguarda o evento 'click' para executar a função interna."*/
botoes.forEach(botao => { 
    botao.addEventListener('click', () => { /*O adEventListner é um gatilho para um evento*/
        const valor = botao.textContent;
        if (valor === 'C') {
            visor.value = '';
            acabouDeCalcular = false;
    } else if (valor === '=') {
            try {
                // Só calcula se o visor não estiver vazio
                if (visor.value !== '') {
                    const resultado = eval(visor.value); // Guarda o número calculado
                    if (resultado === Infinity || resultado === -Infinity) {
                        visor.value = 'Erro';
                        acabouDeCalcular = false;
                    } else {
                        visor.value = resultado;
                        acabouDeCalcular = true;
                    }
                }
            } catch (erro) {
                visor.value = 'Erro';
                acabouDeCalcular = false;
            }
        } else {
            const ehOperador = botao.classList.contains('operador');

            if (visor.value === 'Erro' || (acabouDeCalcular && !ehOperador)) {
                visor.value = '';
            }

            visor.value += valor;
            acabouDeCalcular = false;
        }
    });
});

