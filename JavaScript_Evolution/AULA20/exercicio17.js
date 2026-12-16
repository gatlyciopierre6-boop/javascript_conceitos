const fs = require('fs');
const produtos = [
{ codigo: 1001, nome:"casa"},
{ codigo: 1002, nome:"martelo"},
{ codigo: 1003, nome:"chave inglesa"}
];
const dadosJSON = JSON.stringify(produtos, null, 2);
fs.writeFileSync('produtos.json', dadosJSON);
console.log("Arquivo 'produtos.json' gerado com sucesso.");