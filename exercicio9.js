const prompt = require('prompt-sync')();

console.log("--- ATIVIDADE 9: DIAS DO MÊS ---");
const numeroMes = parseInt(prompt("Digite o número do mês (1 a 12): "));

let nomeMes = "";
let dias = 0;
let mesValido = true;

switch (numeroMes) {
    case 1: nomeMes = "Janeiro"; dias = 31; break;
    case 2: 
        nomeMes = "Fevereiro"; 
        const respostaBissexto = prompt("O ano é bissexto? (sim/nao): ").toLowerCase();
        dias = (respostaBissexto === 'sim' || respostaBissexto === 's') ? 29 : 28;
        break;
    case 3: nomeMes = "Março"; dias = 31; break;
    case 4: nomeMes = "Abril"; dias = 30; break;
    case 5: nomeMes = "Maio"; dias = 31; break;
    case 6: nomeMes = "Junho"; dias = 30; break;
    case 7: nomeMes = "Julho"; dias = 31; break;
    case 8: nomeMes = "Agosto"; dias = 31; break;
    case 9: nomeMes = "Setembro"; dias = 30; break;
    case 10: nomeMes = "Outubro"; dias = 31; break;
    case 11: nomeMes = "Novembro"; dias = 30; break;
    case 12: nomeMes = "Dezembro"; dias = 31; break;
    default:
        console.log("Mês inválido. Digite um número de 1 a 12.");
        mesValido = false;
}

if (mesValido) {
    console.log(`\nMês: ${nomeMes} | Quantidade de dias: ${dias}\n`);
}