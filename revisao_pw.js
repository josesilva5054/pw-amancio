let a = Number(prompt("digite um numero: "));
let b = Number(prompt("digite um numero: "));

if (a > b) {
    alert (`${a} é maior que ${b}`);
} else if (b > a) {
    alert (`${b} é maior que ${a}`)
} else {
    alert ("os valores sao iguais!")
}