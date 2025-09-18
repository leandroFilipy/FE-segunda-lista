let frutas = ['maçã', 'banana','laranja']

console.log(frutas)

console.log(frutas[1])

frutas.push('Morango')
console.log(frutas)

frutas.shift()
console.log(frutas)

let numeros = [1,2,3,4,5,6,7,8,9,10]

numeros.push(22)
console.log(numeros)

numeros.pop();
console.log(numeros)

numeros.unshift(100)
console.log(numeros)

numeros.shift()
console.log(numeros)

let frutas2 = ['manga', 'abacaxi', 'melancia']

let todasFrutas = frutas.concat(frutas2)
console.log(todasFrutas)

console.log(todasFrutas.slice(0,2))

console.log(todasFrutas)
todasFrutas.splice(1,1)
console.log(todasFrutas)

console.log(todasFrutas.indexOf("melancia"))

console.log(todasFrutas.filter(fruta => fruta.startsWith("a")))

console.log(numeros.map(num => num + num))

todasFrutas.forEach(todasFrutas => console.log(todasFrutas))