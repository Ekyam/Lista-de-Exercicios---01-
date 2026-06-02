const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 6: CAIXA ELETRÔNICO ---");
const valorSaque = parseInt(prompt("Digite o valor que deseja sacar (múltiplo de 10): "));

if (valorSaque % 10 !== 0 || valorSaque <= 0) {
    console.log("Erro: O valor deve ser maior que zero e múltiplo de 10.\n");
} else {
    let resto = valorSaque;

    const notas100 = Math.floor(resto / 100);
    resto %= 100;

    const notas50 = Math.floor(resto / 50);
    resto %= 50;

    const notas20 = Math.floor(resto / 20);
    resto %= 20;

    const notas10 = Math.floor(resto / 10);

    console.log(`\nCédulas entregues para o valor de R$ ${valorSaque}:`);
    if (notas100 > 0) console.log(`- ${notas100} nota(s) de R$ 100`);
    if (notas50 > 0)  console.log(`- ${notas50} nota(s) de R$ 50`);
    if (notas20 > 0)  console.log(`- ${notas20} nota(s) de R$ 20`);
    if (notas10 > 0)  console.log(`- ${notas10} nota(s) de R$ 10`);
    console.log();
}