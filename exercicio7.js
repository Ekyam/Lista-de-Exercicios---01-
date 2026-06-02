const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 7: CALCULADORA BÁSICA ---");
const n1 = parseFloat(prompt("Digite o primeiro número: "));
const operacao = prompt("Digite a operação desejada (+, -, *, /): ");
const n2 = parseFloat(prompt("Digite o segundo número: "));

let resultado;
let operacaoValida = true;

switch (operacao) {
    case '+':
        resultado = n1 + n2;
        break;
    case '-':
        resultado = n1 - n2;
        break;
    case '*':
        resultado = n1 * n2;
        break;
    case '/':
        if (n2 === 0) {
            console.log("Erro: Divisão por zero não é permitida.");
            operacaoValida = false;
        } else {
            resultado = n1 / n2;
        }
        break;
    default:
        console.log("Erro: Operação inválida.");
        operacaoValida = false;
}

if (operacaoValida) {
    console.log(`\nResultado: ${n1} ${operacao} ${n2} = ${resultado}\n`);
}