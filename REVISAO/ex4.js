const entrada = require("readline-sync")

const materiais = [];

for (let i = 1; i<=4; i++){
    const material = {
        nome: entrada.question(`Digite o nome do produto ${i}: `),
        quantidade: entrada.questionInt(`Digite a quantidade do produto ${i}: `),
        estoqueMinimo: entrada.questionInt(`Digite a quantidade minima do produto ${i}: `)
    };
    materiais.push(material);
    
}

console.log("------RELATORIO DE ESTOQUE--------");

for (let i= 0; i< materiais.length; i++){
    const produto = materiais[i];


let situacao;
if (produto.quantidade < produto.estoqueMinimo){
    situacao = "REPOR ESTOQUE";

}else{
    situacao = "ESTOQUE OK";
}

console.log(`Material: ${produto.nome}`);
console.log(`quantidade: ${produto.quantidade}`);
console.log(`estoque Minimo: ${produto.estoqueMinimo}`);
console.log(`Situacao: ${situacao}`);
console.log("-".repeat(20));
}