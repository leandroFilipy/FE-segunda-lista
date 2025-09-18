const prompt = require('prompt-sync')();

let valor1 = Number(prompt("Insira o primeiro valor: "))
let valor2 = Number(prompt("Insira o segundo valor: "))
let valor3 = Number(prompt("Insira o terceiro valor: "))

let numeros = [valor1, valor2, valor3];

console.log(numeros.reverse())