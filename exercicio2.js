
/* 2. Crie um programa que pergunte o ano de nascimento de uma pessoa e calcule
sua idade. Com base na idade, exiba se ela é criança (até 12 anos), adolescente
(de 13 a 17 anos), adulta (de 18 a 59 anos) ou idosa (60 anos ou mais). */

const PROMPT = require('prompt-sync')()

let anoNascimento = parseInt(PROMPT("Informe seu ano de nascimento: "))

let anoAtual = 2026
let idade = anoAtual - anoNascimento

if(idade <= 12){
    console.log(" -- CRIANÇA --")
} else if(idade >= 13 && idade <= 17){
    console.log("-- ADOLESCENTE --")
} else if(idade >= 18 && idade <= 59){
    console.log("-- ADULTO(A) --")
} else {
    console.log("-- IDOSO(A)")
} 