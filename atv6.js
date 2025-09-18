const prompt = require("prompt-sync")();

let salario = Number(prompt('Insira o seu salário: '));
let prestacao = Number(prompt('Insira o valor da prestação desejada: '));
let limite = salario * 0.20
let bah = salario - prestacao;

if (prestacao > limite  ){
    console.log("Empréstimo negado")
}else {
    console.log("Empréstimo concedido")
}