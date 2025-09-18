const prompt = require('prompt-sync')();

let letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let senha = "";
function gerarSenha(numero){

for(let i = 0; i < numero; i++){

    let indice = Math.floor(Math.random() * letras.length)
    senha += letras[indice]
}
return senha

}
let size = Number(prompt('Digite a quantidade de caracteres: '))

console.log(gerarSenha(size))