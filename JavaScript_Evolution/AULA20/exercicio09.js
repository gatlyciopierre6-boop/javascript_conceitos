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

const numero1 = entrada.questionFloat("Digite o primeiro numero: ");
const numero2 = entrada.questionFloat("Digite o segundo numero: ");

console.log("\nEscolha uma operacao:");
console.log("1 - Somar");
console.log("2 - Subtrair");
console.log("3 - Multiplicar");
console.log("4 - Dividir");

const opcao = entrada.questionInt("Opcao: ");

switch (opcao) {
    case 1:
        console.log(`Resultado: ${somar(numero1, numero2)}`);
        break;
    case 2:
        console.log(`Resultado: ${subtrair(numero1, numero2)}`);
        break;
    case 3:
        console.log(`Resultado: ${multiplicar(numero1, numero2)}`);
        break;
    case 4: {
        const resultado = dividir(numero1, numero2);
        if (resultado === null) {
            console.log("Nao e possivel dividir por zero.");
        } else {
            console.log(`Resultado: ${resultado}`);
        }
        break;
    }
    default:
        console.log("Opcao invalida.");
}
