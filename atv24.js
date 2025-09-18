const prompt =require('prompt-sync')();

let maximo = Number(prompt('Insira um valor maximo: '))
let minimo = Number(prompt('Insira um valor minimo: '))
let bah;

function gerarNumero(maximo, minimo){

    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo
}

console.log(gerarNumero(maximo,minimo))