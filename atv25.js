const prompt = require('prompt-sync')();

let valor = prompt('Digite uma expressão matemática (ex: 2+3*4): ')

function calculadora(valor){

    return eval(valor)
}

console.log(calculadora(valor));