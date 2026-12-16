const entrada = require("readline-sync");
console.log("=========Compras na cantina==========")
const nome = entrada.question("digite o nome do produto: ");
const precoUnitario = entrada.questionFloat("digite o preco do produto: ");
const quantidade = entrada.questionInt("digite qual foi a quantidade comprada: ")

const total = precoUnitario * quantidade;
console.log(`${nome} | R$ ${precoUnitario} | Quantidade: ${quantidade}
Total: R$ ${total.toFixed(2)}`);
