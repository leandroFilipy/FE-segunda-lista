const prompt = require("prompt-sync")();

let compra = Number(prompt("Insira o valor da venda: "))

let desconto1;
let desconto2;

if (compra < 20){
let desconto1 = compra * 0.45;
let compra2 = desconto1 + compra;
console.log("O valor a ser pago é: " + compra2);

}else if(compra > 20){
let desconto2 = compra * 0.30;
let compra3 = desconto2 + compra;
console.log("O valor a ser pago é: " +compra3 )
}