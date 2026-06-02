/* 1. Escreva um programa que pergunte a nota de um aluno (de 0 a 10). Exiba se o
aluno foi Aprovado (nota maior ou igual a 7), em Recuperação (nota entre 5 e 6.9)
ou Reprovado (nota menor que 5).*/


const PROMPT = require('prompt-sync')(); 

let notaAluno = parseFloat(PROMPT("Informe sua nota: "));

if (notaAluno >= 7){
    console.log("-- APROVADO --");
} else if(notaAluno >= 5 && notaAluno <= 6.9) {
   console.log(" -- RECUPERAÇÃO --");
} else {
    console.log(" -- REPROVADO --");
}
