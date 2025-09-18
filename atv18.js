const prompt = require('prompt-sync');


let numeros = [1,2,3,4,5,6,7,8,9,10]


console.log(numeros.join(" - "))

console.log(numeros.reverse())

console.log(numeros.slice(0, 2))

let nomes = ['Leandro', 'André', 'José', 'Gabriel', 'Hugo']

console.log(nomes.sort())


console.log(numeros.filter(num => num % 2 ===0))

console.log(numeros.map(num => num * num))


console.log(numeros.reduce((contador, num) => contador + num, 0))

nomes.forEach(nome => console.log(nome))


