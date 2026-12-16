const entrada = require("readline-sync");
console.log("==============Sistema de autenticação============")
const usuarioCorreto = "admin";
const senhaCorreta = "1234";
let tentativas = 0;
let acessoPermitido = false;

while (tentativas < 3 && !acessoPermitido) {
    const usuario = entrada.question("Usuario: ");
    const senha = entrada.question("Senha: ");
    tentativas++;

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        acessoPermitido = true;
        console.log("Acesso permitido.");
    } else {
        console.log("Usuario ou senha incorretos.");
    }
}

if (!acessoPermitido) {
    console.log("Acesso bloqueado depois de tres tentativas.");
}
