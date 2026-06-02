const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 5: DESCONTO PROGRESSIVO ---");
const valorCompra = parseFloat(prompt("Digite o valor total da compra (R$): "));

let percentualDesconto = 0;

if (valorCompra < 100) {
    percentualDesconto = 0;
} else if (valorCompra >= 100 && valorCompra <= 299.99) {
    percentualDesconto = 0.10;
} else if (valorCompra >= 300 && valorCompra <= 499.99) {
    percentualDesconto = 0.15;
} else {
    percentualDesconto = 0.20;
}

const valorDesconto = valorCompra * percentualDesconto;
const valorFinal = valorCompra - valorDesconto;

console.log(`\nValor original: R$ ${valorCompra.toFixed(2)}`);
console.log(`Desconto aplicado: R$ ${valorDesconto.toFixed(2)} (${percentualDesconto * 100}%)`);
console.log(`Valor final a pagar: R$ ${valorFinal.toFixed(2)}\n`);