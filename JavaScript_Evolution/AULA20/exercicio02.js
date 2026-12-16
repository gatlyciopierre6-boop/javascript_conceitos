const entrada = require("readline-sync");
console.log("===============Calculadora básica=============")
const nm1 = entrada.questionFloat("digite o primeiro numero: ")
const nm2 = entrada.questionFloat("digite o segundo numero: ")

const soma = nm1 + nm2;
const subtracao = nm1 - nm2;
const multiplicação = nm1 * nm2;;
const divisão  = nm1/nm2;
const resto = nm1 % nm2;

console.log(`soma: ${soma}`);
console.log(`subtração,: ${subtracao}`);
console.log(`multiplicação: ${multiplicação}`);
console.log(`divisão: ${divisão}`);
console.log(`resto: ${resto}`);