const entrada = require("readline-sync");

const produtos = [];
let proximoId = 1;

function cadastrarProduto() {
    const nome = entrada.question("Nome do produto: ").trim();
    const preco = entrada.questionFloat("Preco do produto: R$ ");
    const quantidade = entrada.questionInt("Quantidade em estoque: ");

    produtos.push({ id: proximoId, nome, preco, quantidade });
    console.log(`Produto cadastrado com ID ${proximoId}.`);
    proximoId++;
}

function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    produtos.forEach((produto) => {
        console.log(
            `ID: ${produto.id} | ${produto.nome} | R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`
        );
    });
}

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

function buscarProduto() {
    const id = entrada.questionInt("Digite o ID do produto: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
        return;
    }

    const produto = produtos[indice];
    console.log(
        `ID: ${produto.id} | ${produto.nome} | R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`
    );
}

function atualizarProduto() {
    const id = entrada.questionInt("Digite o ID do produto que deseja atualizar: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
        return;
    }

    const produto = produtos[indice];
    console.log("1 - Alterar nome | 2 - Alterar preco | 3 - Alterar quantidade");
    const campo = entrada.questionInt("Escolha o dado para atualizar: ");

    if (campo === 1) {
        produto.nome = entrada.question("Novo nome: ").trim();
    } else if (campo === 2) {
        produto.preco = entrada.questionFloat("Novo preco: R$ ");
    } else if (campo === 3) {
        produto.quantidade = entrada.questionInt("Nova quantidade: ");
    } else {
        console.log("Opcao invalida. Produto nao foi alterado.");
        return;
    }

    console.log("Produto atualizado.");
}

function excluirProduto() {
    const id = entrada.questionInt("Digite o ID do produto que deseja excluir: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
        return;
    }

    const produtoRemovido = produtos.splice(indice, 1)[0];
    console.log(`Produto \"${produtoRemovido.nome}\" excluido.`);
}

let opcao;
do {
    console.log("\n1 - Cadastrar | 2 - Listar | 3 - Buscar | 4 - Atualizar | 5 - Excluir | 0 - Sair");
    opcao = entrada.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao === 3) {
        buscarProduto();
    } else if (opcao === 4) {
        atualizarProduto();
    } else if (opcao === 5) {
        excluirProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
} while (opcao !== 0);