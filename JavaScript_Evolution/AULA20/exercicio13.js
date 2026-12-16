const entrada = require("readline-sync");
console.log("=========Meu primeiro objeto============");

const nome_produto = entrada.question("digite o nome do produto: ");
const preco_produto = entrada.questionFloat("digite o preco do produto: ");
const quantidade_produto = entrada.questionInt("digite a quantidade comprada do produto: ")

const total = preco_produto * quantidade_produto;

 estoque (
    nome_produto,
    preco_produto,
    quantidade_produto,
    total
);
   
console.log (estoque)