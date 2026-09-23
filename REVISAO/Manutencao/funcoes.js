function calcularMaoDeObra(horas){
    const valorHora = 80.00
    return horas * valorHora
}

function cacularTotal(valorPecas, horas){
    return valorPecas + calcularMaoDeObra(horas)
}

function verificarGarantia(meses){
    if (meses <=6){
        return "EM GARANTIA "
    }else{
        return "SEM GARANTIA"
    }
}

module.exports = {
    calcularMaoDeObra,
    cacularTotal,
    verificarGarantia
}