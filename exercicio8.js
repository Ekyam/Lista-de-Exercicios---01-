const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 8: PIZZARIA ---");
const tamanho = prompt("Digite o tamanho da pizza (P, M ou G): ").toUpperCase();
const tipoBorda = prompt("Digite o tipo de borda (tradicional ou recheada): ").toLowerCase();

let precoTotal = 0;
let pedidoValido = true;

switch (tamanho) {
    case 'P':
        precoTotal = 25.00;
        break;
    case 'M':
        precoTotal = 35.00;
        break;
    case 'G':
        precoTotal = 45.00;
        break;
    default:
        console.log("Tamanho inválido!");
        pedidoValido = false;
}

if (pedidoValido) {
    switch (tipoBorda) {
        case 'tradicional':
            break;
        case 'recheada':
            precoTotal += 8.00;
            break;
        default:
            console.log("Tipo de borda inválido!");
            pedidoValido = false;
    }
}

if (pedidoValido) {
    console.log(`\nResumo do Pedido: Pizza ${tamanho}, Borda ${tipoBorda}.`);
    console.log(`Valor total: R$ ${precoTotal.toFixed(2)}\n`);
}