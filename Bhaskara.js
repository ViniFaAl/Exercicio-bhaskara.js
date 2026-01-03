//Declarando as variaveis 
var delta, a = 2, b = 5, c = 3;

//Calculando o delta
delta = (b * b) - (4 * a * c);

//Mostrando o valor do delta
console.log("O valor do delta é: " + delta);

//Fazendo calculo de Bhaskara
var x1 = (-b + Math.sqrt(delta)) / (2 * a);
var x2 = (-b - Math.sqrt(delta)) / (2 * a);

//Mostrando os resultados
console.log("O valor de X1 é: " + x1);
console.log("O valor de X2 é: " + x2);

