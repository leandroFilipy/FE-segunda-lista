const prompt = require("prompt-sync")();

let valor = Number(prompt('Insira seu valor: '))

let taxa = valor * 0.15;

console.log(valor + taxa)