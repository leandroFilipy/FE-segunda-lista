const prompt = require("prompt-sync")();

let tempo = Number(prompt('Insira o tempo: '));
let velocidade = Number(prompt('Insira a velocidade: '))
let distancia = tempo * velocidade


console.log("A distância percorrida foi: " + distancia)