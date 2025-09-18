const prompt = require('prompt-sync')();

let valor1 = Number(prompt("Insira o primeiro valor: "))
let valor2 = Number(prompt("Insira o segundo valor: "))
let valor3 = Number(prompt("Insira o terceiro valor: "))

let numeros = [valor1, valor2, valor3];

function ordem () {

    let maior1;
    let maior2;
    let maior3;
    if (valor1 > valor2 && valor1 > valor3 && valor2 > valor3){
        console.log("A ordem é: " + valor1 + ", " + valor2 + ", " + valor3)
    }

    else if(valor1 > valor2 && valor1 > valor3 && valor2 < valor3){
        console.log("A ordem é: " + valor2 + " " + valor3 + " " + valor1)
    }

    else if(valor1 < valor2 && valor2 > valor3 && valor1 > valor3){
        console.log("A ordem é: " + valor2 + " " + valor1 + " " + valor3)
    }

    else if(valor1 < valor2 && valor2 > valor3 && valor1 < valor3){
        console.log("A ordem é: " + valor2 + " " + valor1 + " " + valor3)
    }

    else if(valor3 > valor1 && valor3 > valor2 && valor2 > valor1){
        console.log("A ordem é: " + valor3 + " " + valor2 + " " + valor1)
    }

    else if(valor3 > valor1 && valor3 > valor2 && valor2 < valor1){
        console.log("A ordem é: " + valor3 + " " + valor1 + " " + valor2)
    }

    
}
ordem();
