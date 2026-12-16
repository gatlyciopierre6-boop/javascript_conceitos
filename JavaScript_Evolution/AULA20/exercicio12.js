const entrada = require("readline-sync");

const produtos = [];

function adicionarProduto() {
    const produto = entrada.question("Nome do produto: ").trim();
    if (produto === "") {
        console.log("O nome do produto nao pode ficar vazio.");
        return;
    }

    produtos.push(produto);
    console.log(`Produto \"${produto}\" adicionado.`);
}

function listarProdutos() {
    if (produtos.length === 0) {
        console.log("A lista de compras esta vazia.");
        return;
    }

    console.log("Produtos na lista:");
    produtos.forEach((produto, indice) => {
        console.log(`${indice + 1} - ${produto}`);
    });
}

function pesquisarProduto() {
    const busca = entrada.question("Produto para pesquisar: ").trim();
    const encontrado = produtos.find(
        (produto) => produto.toLowerCase() === busca.toLowerCase()
    );

    if (encontrado) {
        console.log(`Produto \"${encontrado}\" encontrado na lista.`);
    } else {
        console.log(`Produto \"${busca}\" nao encontrado.`);
    }
}

let opcao;
do {
    console.log("\n1 - Adicionar | 2 - Listar | 3 - Pesquisar | 0 - Sair");
    opcao = entrada.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        adicionarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao === 3) {
        pesquisarProduto();
    } else if (opcao === 0) {
        console.log("Saindo da lista de compras.");
    } else {
        console.log("Opcao invalida.");
    }
} while (opcao !== 0);