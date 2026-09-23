const entrada = require('readline-sync')
const temperatura = entrada.questionFloat("digite a temperatura em °C: ");

if (temperatura<= 60){
    console.log(`A temperatura de ${temperatura}°C esta NORMAL`);
}else if (temperatura<=80){
    cconsole.log(`A temperatura ${temperatura}°C esta em situacao de ATENCAO`);
}else{
    console.log(`A temperatura ${temperatura}°C esta em situcao CRITICA`)
};