const prompt = require('prompt-sync')();


const leandro = new Object();

leandro.nome = String(prompt('Insira o nome lindão: '))
leandro.sexo = String(prompt('Insira o sexo: '))
leandro.idade = String(prompt('Insira sua idade: '))

console.log(leandro)