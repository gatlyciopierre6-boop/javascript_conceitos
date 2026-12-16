const entrada = require("readline-sync");

const nome = entrada.question("Nome do produto: ");
const preco = entrada.questionFloat("Preco do produto: R$ ");
const quantidade = entrada.questionInt("Quantidade em estoque: ");

const produto = {
    id: 1,
    nome,
    preco,
    quantidade,
};

const valorEstoque = produto.preco * produto.quantidade;

console.log("\nDados do produto:");
console.log(`{ id: ${produto.id}, nome: "${produto.nome}", preco: ${produto.preco.toFixed(2)}, quantidade: ${produto.quantidade} }`);
console.log(`Valor em estoque: R$ ${valorEstoque.toFixed(2)}`);