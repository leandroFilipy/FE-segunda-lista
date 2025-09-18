const prompt = require('prompt-sync')();

let decisao = prompt('quer digitar?: ')
let array =[];

while(decisao === 'sim'){

    let valor = Number(prompt('Insira o valor:'))
    array.push(valor);

    decisao = prompt('quer digitar?: ')

}
console.log(array.sort((a,b) => a - b))