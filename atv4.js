const prompt = require("prompt-sync")();

let valor = Number(prompt('Insira o valor: '))

if (valor > 20){

    let valorMetade = valor / 2;
    console.log("A metade desse valor digitado é: " + valorMetade)
}else if (valor <= 20){

    let valorMetade = valor / 2;
    console.log(valorMetade)
}