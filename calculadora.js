   let a =1;
    let b= 10;

function suma(){
 print(a+b)
}

function resta(){
 print(a-b)
}

function multiplicacion(){
 print(a*b)
}

function dividir(a, b) {
    if (b === 0) {
        return "Error: división por cero";
    }
    return a / b;
}
function potencia(base, exponente) {
    return Math.pow(base, exponente);
}

module.exports = { potencia };
// Ejemplo de exportación si usas módulos
module.exports = { dividir };
