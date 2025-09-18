const prompt = require('prompt-sync')();

let capital = Number(prompt('Insira o capital inicial: '))
let juros = Number(prompt('Insira a taxa de juros em porcentual: '))
let tempo = Number(prompt('Insira a quantidade de meses: '))

 juros = juros / 100;

let montante = capital * Math.pow(1 + juros, tempo)

console.log("O montante será de: " + montante.toFixed(2))
