const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 10: ESTACIONAMENTO ---");
const horas = parseFloat(prompt("Digite a quantidade de horas que o veículo ficou estacionado: "));

// Math.ceil arredonda horas fracionadas para cima (Ex: 1.2 horas vira 2 horas)
const horasInteiras = Math.ceil(horas); 
let valorCobrado = 0;

switch (true) {
    case (horasInteiras <= 0):
        valorCobrado = 0;
        break;
    case (horasInteiras === 1):
        valorCobrado = 8.00;
        break;
    case (horasInteiras === 2):
        valorCobrado = 8.00 + 6.00; 
        break;
    case (horasInteiras === 3):
        valorCobrado = 8.00 + 6.00 + 4.00; 
        break;
    default: 
        // Acima de 3 horas
        const valorPrimeirasHoras = 8.00 + 6.00 + 4.00; // R$ 18,00
        const horasAdicionais = horasInteiras - 3;
        valorCobrado = valorPrimeirasHoras + (horasAdicionais * 2.00);
        break;
}

console.log(`\nTempo total considerado: ${horasInteiras} hora(s) (arredondado se fracionado)`);
console.log(`Valor total a pagar: R$ ${valorCobrado.toFixed(2)}\n`);