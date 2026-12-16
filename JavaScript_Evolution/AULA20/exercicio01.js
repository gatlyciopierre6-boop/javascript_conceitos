const entrada = require("readline-sync");
console.log("==========Meu primeiro programa========")
const nome = entrada.question("digite o seu nome:");
const idade = entrada.questionInt("digite a sua idade:");
const cidade = entrada.question("digite a sua cidade:")

console.log(`nome: ${nome}| idade: ${idade}| cidade: ${cidade}`);
console.log(`Ola, ${nome} Voce tem ${idade} anos e mora em ${cidade}.`);
