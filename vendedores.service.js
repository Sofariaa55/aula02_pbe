let vendedores = require("./mockup.vendedores.js")

const cadastrar = (matricula, nome, salario, comissao) => {
    let vendedor = {
        matricula,
        nome,
        salario,
        comissao
    }

    vendedores.push(vendedor)
}

const listar = () => {
    vendedores.forEach((vendedor, indice) => {
        console.log(indice, vendedor)
    })
}

const buscar = (busca) => {
    let resultado = []

    vendedores.forEach((vendedor) => {
        if (JSON.stringify(vendedor).toLowerCase().includes(busca.toLowerCase())) {
            resultado.push(vendedor)
        }
    })

    console.log(resultado)
}

const buscarPorMatricula = (matricula) => {
    let resultado = []

    vendedores.forEach((vendedor) => {
        if (vendedor.matricula == matricula) {
            resultado.push(vendedor)
        }
    })

    console.log(resultado)
}

const buscarPorNome = (nome) => {
    let resultado = []

    vendedores.forEach((vendedor) => {
        if (vendedor.nome.toLowerCase().includes(nome.toLowerCase())) {
            resultado.push(vendedor)
        }
    })

    console.log(resultado)
}

const excluirPorMatricula = (matricula) => {
    let indice = -1

    vendedores.forEach((vendedor, i) => {
        if (vendedor.matricula == matricula) {
            indice = i
        }
    })

    if (indice != -1) {
        vendedores.splice(indice, 1)
        console.log("Vendedor excluído com sucesso!")
    } else {
        console.log("Vendedor não encontrado!")
    }
}


// TESTES

console.log("----- CADASTRAR -----")
cadastrar(5, "Luísa", 4000, 0.15)

console.log("----- LISTAR -----")
listar()

console.log("----- BUSCAR GERAL -----")
buscar("4000")

console.log("----- BUSCAR POR MATRÍCULA -----")
buscarPorMatricula(5)

console.log("----- BUSCAR POR NOME -----")
buscarPorNome("Luísa")

console.log("----- EXCLUIR POR MATRÍCULA -----")
excluirPorMatricula(5)

console.log("----- LISTAR APÓS EXCLUSÃO -----")
listar()