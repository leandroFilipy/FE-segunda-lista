const prompt = require('prompt-sync')();


let decisao = prompt('Primeiro array, Quer continuar digitando?')

let array = []
let array2 = []


while(decisao == 'sim'){

    let valor = Number(prompt('Insira o valor: '))

    decisao = prompt('Quer continuar digitando?: ')
    array.push(valor)
}



let decisao2 = prompt('Segundo array, Quer continuar digitando?')

while(decisao2 === 'sim'){

    let valor2 = Number(prompt('Insira um valor: '))
    array2.push(valor2)

    decisao2 = prompt('Quer continuar digitando?: ')
}

console.log(array.concat(array2))


