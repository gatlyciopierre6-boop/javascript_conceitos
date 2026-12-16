const entrada = require("readline-sync");

const produtos = [];
let proximoId = 1;

function cadastrarProduto() {
const nome = entrada.question("Nome do produto: ");
const preco = entrada.questionFloat("Preco do produto: R$ ");
const quantidade = entrada.questionInt("Quantidade em estoque: ");

produtos.push({
        id: proximoId,
        nome,
        preco,
        quantidade
    });
    console.log(`Produto cadastrado com ID ${proximoId}.`);
    proximoId++;
}

function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    produtos.forEach((produto) => {
        console.log(
            `ID: ${produto.id} | ${produto.nome} | R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`
        );
    });
}

let opcao;
do {
    console.log("\n1 - Cadastrar | 2 - Listar | 0 - Sair");
    opcao = entrada.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
} while (opcao !== 0);