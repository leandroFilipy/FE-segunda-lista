const prompt = require('prompt-sync')();


const leandro = new Object();

leandro.nome = String(prompt('Insira o nome lindão: '))
leandro.sexo = String(prompt('Insira o sexo: '))
leandro.idade = Number(prompt('Insira sua idade: '))
leandro.hobby = String(prompt('Insira seu hobby: '))


let hobbies = ['Bicicleta', 'Codar em java']
hobbies.push(leandro.hobby)


console.log(leandro);
console.log("Meus hobbies são: " + hobbies)