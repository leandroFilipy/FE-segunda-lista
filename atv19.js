const promtp = require('prompt-sync')();

const idades = [19,20,9,40,2,17,13,11,60]

console.log(idades.every(idade => idade > 1))