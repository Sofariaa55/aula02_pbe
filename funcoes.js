// char nome[100];
let nome = "Fulano da Silva"

console.log(nome)
console.log(nome.length)

let senha = "senha123"

if (senha.length < 8) {
    console.log("Senha fora do padrão")
}else {
    console.log("Cadastro realizado com sucesso!")
}

let endereco = " Rua Sem Saída, nº 35 "

console.log(endereco.trim())
console.log(endereco.toUpperCase().trim())
console.log(endereco)

endereco = endereco.trim()

console.log(endereco)

console.log(endereco.toUpperCase())

console.log(nome)

console.log(nome.includes("F"))

let busca = "Fo"

if(nome.toLowerCase().includes(busca.toLocaleLowerCase())) {
    console.log(nome)
}else {
    console.log("Não encontrado")
}

let usuarios = [
   "Sara de Paula",
   "Breno Frazão",
   "Mikael Dias",
   "ViCtOr SaNtAnA",
   "PEDRO GUARIZO",
   "Pedro Vitor",
   "Pedro Pedro",
   "Pedro Santana"
]

// for(let i = 0; i < usuarios.length; i++){
//     console.log(usuarios[i])
// }

busca = "santana"

usuarios.forEach((usuario, indice) => {
    if(usuario.toLowerCase().includes(busca.toLowerCase())) {
        console.log(indice, usuario)
    }
})

endereco = "Rua das Avenidas, n° 15, Jd. das Ruas"

console.log(endereco.replace("n°", ""))

endereco = endereco.replace("n°", "")

console.log(endereco.split(","))

endereco = endereco.split(",")

console.log(endereco[0])


let numeros = [1, 2, 3, 4, 5]

console.log(numeros)

numeros.push(2)

console.log(numeros)

numeros.pop()
numeros.pop()//Remove último valor do vetor

console.log(numeros)

numeros.splice(1, 2)

console.log(numeros)

numeros.push(7)
numeros.push(8)
numeros.push(9)

console.log(numeros)

numeros.forEach( (numero, indice) => {
    if(numero == 4){
   numeros.splice(indice, 1)
    }
})

console.log(numeros)

let produtos = [
   {
   "marca": "Xaiomi",
    "modelo": "Poco X8",
    "quantidade": 30,
    "preco":2300
   },
   {
    "marca":"Xiaomi",
    "modelo":"Redmi Note 9",
    "quantidade":50,
    "preco":1800
   },
   {
    "marca":"Nokia",
    "modelo":"Tijolao",
    "quantidade":5,
    "preco":900
   },
   {
    "marca":"Motorola",
    "modelo": "v3",
    "quantidade":10,
    "preco":2800
   }
]

console.log(produtos)

produtos.forEach((produto, indice) => {
    if(produto.modelo.toLowerCase().includes("redmi")) {
        console.log(produto.quantidade)
    }
});