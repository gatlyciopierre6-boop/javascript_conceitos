const entrada = require("readline-sync");
console.log("===========Lista de compras===============");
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

    console.log("Produtos que estao ma lista:");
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
    opcao = entrada.questionInt("Escolha uma dessas opcoes: ");

    switch (opcao) {
        case 1:
            adicionarProduto();
            break;
        case 2:
            listarProdutos();
            break;
        case 3:
            pesquisarProduto();
            break;
        case 0:
            console.log("Saindo da lista de compras.");
            break;
        default:
            console.log("Opcao nao encontrada.");
    }
} while (opcao !== 0);
