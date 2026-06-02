/* 3. Escreva um programa que pergunte o salário mensal de um funcionário e o
percentual de aumento concedido pela empresa. Caso o salário seja menor que
R$ 1.500,00, o percentual de aumento deve ser dobrado automaticamente. Exiba o
novo salário do funcionário. */

const PROMPT = require('prompt-sync')()

let salarioMensal = parseFloat(PROMPT("Informe o seu salário mensal: "))

let percentual = parseFloat(PROMPT("Informe o percentual de aumento concedido pela empresa:"))

if (salarioMensal < 1500 ){
    percentual = percentual *2
}

let valorDoAumento = salarioMensal * (percentual / 100)
let novoSalario = salarioMensal + valorDoAumento

console.log("O novo salário do funcionário é: " + novoSalario.toFixed(2))