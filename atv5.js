const prompt = require("prompt-sync")();


let valor1 = Number(prompt("Insira o primeiro valor: "))
let valor2 = Number(prompt("Insira o segundo valor: "))
let resultado;

if(valor1 %2 == 0 && valor2 %2 ==0){
    
    resultado = valor1 + valor2
    if(resultado > 10){
        console.log(resultado)
    }

}else {
        console.log("Um dos valores não é positivo ou a soma deles não é maior que 10")
    }