const entrada = require("readline-sync");
console.log("=============Média escolar============")
const nome = entrada.question("digite o seu nome: ");
const nota1 = entrada.questionFloat("digite a primeira nota: ")
const nota2 = entrada.questionFloat("digite a segunda nota: ")
const nota3 = entrada.questionFloat("digite a terceira nota: ")
const nota4 = entrada.questionFloat("digite a quarta nota: ")

const media = (nota1 + nota2 + nota3 + nota4)/4;

console.log(`${nome} | ${nota1}, ${nota2}, ${nota3}, ${nota4}-> Media: ${media.toFixed(2)}`);