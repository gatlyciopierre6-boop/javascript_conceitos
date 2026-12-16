const entrada = require("readline-sync");
console.log("============Gerador de tabuada=========")
const numero = entrada.questionInt("Digite um numero inteiro: ");

for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
    console.log(`${numero} x ${multiplicador} = ${numero * multiplicador}`);
}
