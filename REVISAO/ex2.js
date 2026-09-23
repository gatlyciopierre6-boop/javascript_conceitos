const entrada = require("readline-sync");
console.log("========MEDIA DE CINCO MEDIÇOES=========");

let acumulador = 0;

for (let i = 1; i <= 6; i++) {
  const peca = entrada.questionFloat(`digite o valor da peca ${i}: `);
  acumulador += peca;
}

const media = acumulador/ 6;

console.log(`Soma das medições: ${acumulador}`);
console.log(`Média final: ${media.toFixed(2)}`);