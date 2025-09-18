const prompt = require('prompt-sync')();

let valor = Number(prompt('Insira um valor: '))

let valorReduzido = valor - 1
let valorAumentado = valor + 1
console.log(valorReduzido)
console.log(valor)
console.log(valorAumentado)