const entrada = require("readline-sync");

function maiorNota(notas) {
    return Math.max(...notas);
}

function menorNota(notas) {
    return Math.min(...notas);
}

function calcularMedia(notas) {
    const soma = notas.reduce((total, nota) => total + nota, 0);
    return soma / notas.length;
}

function contarNotas(notas) {
    const iguaisOuAcimaDe70 = notas.filter((nota) => nota >= 70).length;
    const abaixoDe70 = notas.filter((nota) => nota < 70).length;
    return { iguaisOuAcimaDe70, abaixoDe70 };
}

const notas = [];

for (let i = 0; i < 5; i++) {
    notas.push(entrada.questionFloat(`Digite a sua nota ${i + 1}: `));
}

const contagem = contarNotas(notas);

console.log(`Maior: ${maiorNota(notas)} | Menor: ${menorNota(notas)}`);
console.log(
    `Media: ${calcularMedia(notas)} | >= 70: ${contagem.iguaisOuAcimaDe70} | Abaixo de 70: ${contagem.abaixoDe70}`
);
