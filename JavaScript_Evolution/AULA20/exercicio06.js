const entrada = require("readline-sync");
console.log("===========Loja de tecnologia============")
const valorCompra = entrada.questionFloat("Digite o valor da compra: R$ ");

let percentualDesconto;

if (valorCompra < 100) {
    percentualDesconto = 0;
} else if (valorCompra < 300) {
    percentualDesconto = 0.05;
} else if (valorCompra < 500) {
    percentualDesconto = 0.10;
} else {
    percentualDesconto = 0.15;
}

const valorDesconto = valorCompra * percentualDesconto;
const total = valorCompra - valorDesconto;

console.log(`Compra: R$ ${valorCompra.toFixed(2)} | Desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Total: R$ ${total.toFixed(2)}`);
