const entrada = require("readline-sync");

function somar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

const nm1 = entrada.questionFloat("Digite o primeiro numero: ");
const nm2 = entrada.questionFloat("Digite o segundo numero: ");

console.log("\nEscolha uma operacao:");
console.log("1 - Somar");
console.log("2 - Subtrair");
console.log("3 - Multiplicar");
console.log("4 - Dividir");

const opcao = entrada.questionInt("Opcao: ");

if (opcao === 1) {
    console.log(`Resultado: ${somar(nm1, nm2)}`);
} else if (opcao === 2) {
    console.log(`Resultado: ${subtrair(nm1, nm2)}`);
} else if (opcao === 3) {
    console.log(`Resultado: ${multiplicar(nm1, nm2)}`);
} else if (opcao === 4) {
    const resultado = dividir(nm1, nm2);
    if (resultado === null) {
        console.log("Nao e possivel dividir por zero.");
    } else {
        console.log(`Resultado: ${resultado}`);
    }
} else {
    console.log("Opcao invalida.");
}
