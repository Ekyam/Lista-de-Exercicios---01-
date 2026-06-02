const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 4: MAIOR DE TRÊS NÚMEROS ---");
const num1 = parseInt(prompt("Digite o primeiro número inteiro: "));
const num2 = parseInt(prompt("Digite o segundo número inteiro: "));
const num3 = parseInt(prompt("Digite o terceiro número inteiro: "));

let maior = num1;

if (num2 > maior) {
    maior = num2;
}
if (num3 > maior) {
    maior = num3;
}

console.log(`O maior número digitado foi: ${maior}\n`);