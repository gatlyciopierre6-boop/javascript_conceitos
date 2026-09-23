const entrada = require("readline-sync")
const funcoes = require(`./funcoes`);

const maquina = entrada.question("Digite o nome da maquina: ");
const valorPecas = entrada.questionFloat("Digite o valor das pecas R$: ")

const horas = entrada.questionInt("Quantas horas trabalhadas:")
const meses = entrada.questionInt("quantos meses desde a ultima manutencao: ")

con