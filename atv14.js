const prompt = require('prompt-sync')();

let palavra = String(prompt('Insira a palavra: '))

let letra = String(prompt('Qual letra deve ser informada: '))
let contador =0;

for (let i = 0; i < palavra.length; i++) {
    if (palavra[i] === letra) {
        contador++;

    }
}

            console.log("aparece " + contador + " vezes")
