let incluidos = [];
    let lista = document.querySelector('.friends__container');  
function adicionar() {
    let nome = document.querySelector('input').value;
    if (nome == '') {
        alert ('Digite o nome do amigo');
        return;
    }
    incluidos.push(nome);
    let limparBarra = document.querySelector('input');
    limparBarra.value = ('');
    lista.innerHTML = incluidos;
}

function reiniciar () {
    incluidos = [];
    let limparBarra = document.querySelector('input');
    limparBarra.value = '';
     let lista = document.querySelector('.friends__container');
    lista.innerHTML = '';
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
    i = 0

}

function sortear () {
    if (incluidos.length < 4) {
        alert ('Número de pessoas insuficiente para realizar o sorteio');
        return;
    }
embaralha(incluidos);
let sorteio = document.getElementById('lista-sorteio');
i = 0
while (i < incluidos.length) {
    if (i == incluidos.length - 1) {
        sorteio.innerHTML = sorteio.innerHTML + incluidos[i] + '➝' + incluidos[0] + '<br>';
    } else {
       sorteio.innerHTML = sorteio.innerHTML + incluidos[i] + '➝' + incluidos[i+1] + '<br>' ; 
    }
    i++;
}

}
function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}