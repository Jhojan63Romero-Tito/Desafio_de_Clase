// Serie de Fibonacci
/*let N = parseInt(prompt("Ingrese el limte: "))
let a = 0;
let b = 1;
let c = 0
let c = a + b
for (let i=1 ; c<=N ; i++){
    let c = a + b;
    document.write(+a);
    a = b;
    b = c;
}*/

// Filtrado de Primos
/*let input = document.getElementById("cantidad");
let numero = parseInt(input.value);
let contador = 0;
for (let i = 1; i <= numero; i++) {
    // Si el residuo es cero, encontramos un divisor exacto
    if (numero % i === 0) {
        contador++; 
    }
}

let resultadoDiv = document.getElementById("resultado");

if (contador === 2) {
    resultadoDiv.innerHTML = "El número " + numero + " es primo.";
} else {
    resultadoDiv.innerHTML = "El número " + numero + " no es primo.";
}*/

// Garantiza que los menús se activen SÍ O SÍ cuando el HTML termine de cargar
// Espera a que el HTML esté cargado completamente
// Funciones globales para que el HTML acceda directamente a ellas sin importar bloqueos locales

function ejecutarFibonacciOriginal() {
    var inputN = document.getElementById("limiteFibonacci");
    var N = parseInt(inputN.value);
    var resultadoDiv = document.getElementById("resultadoFibonacci");

    if (isNaN(N) || N <= 0) {
        resultadoDiv.innerHTML = "<span style='color:red;'>Por favor, ingrese un número válido.</span>";
        return;
    }

    var va = 0, vb = 1, cadena = ""; 
    for (var i = 1; i <= N; i++) {
        var vc = va + vb;
        cadena += va + " "; 
        va = vb;
        vb = vc;
    }
    resultadoDiv.innerHTML = "Sucesión generada: " + cadena;
}

function ejecutarFiltroPrimosOriginal() {
    var inputNum = document.getElementById("cantidad");
    var numero = parseInt(inputNum.value);
    var contador = 0;
    var resultadoDiv = document.getElementById("resultado");

    if (isNaN(numero) || numero <= 0) {
        resultadoDiv.innerHTML = "<span style='color:red;'>Por favor, ingrese un número válido.</span>";
        return;
    }

    for (var i = 1; i <= numero; i++) {
        if (numero % i === 0) contador++;
    }

    if (contador === 2) {
        resultadoDiv.innerHTML = "El número " + numero + " es primo.";
    } else {
        resultadoDiv.innerHTML = "El número " + numero + " no es primo.";
    }
}

function calcularPanelesSolar() {
    var input = document.getElementById("nivelesPaneles");
    var n = parseInt(input.value);
    var divRes = document.getElementById("resPaneles");

    if (isNaN(n) || n <= 0) {
        divRes.innerHTML = "<span style='color:red;'>Error: Ingrese niveles válidos.</span>";
        return;
    }

    var xa = 0, xb = 1, xc = 0, txt = "<ul>";
    for (var i = 1; i <= n; i++) {
        if (i === 1) {
            txt += "<li>☀️ Nivel 1: Se despliegan <strong>" + xb + "</strong> celdas.</li>";
        } else {
            xc = xa + xb; xa = xb; xb = xc;
            txt += "<li>☀️ Nivel " + i + ": Se despliegan <strong>" + xb + "</strong> celdas.</li>";
        }
    }
    divRes.innerHTML = txt + "</ul>";
}

function calcularFrecuenciaRadio() {
    var input = document.getElementById("frecuenciaCanal");
    var num = parseInt(input.value);
    var divRes = document.getElementById("resRadio");

    if (isNaN(num) || num <= 0) {
        divRes.innerHTML = "<span style='color:red;'>Error: Ingrese una frecuencia válida.</span>";
        return;
    }

    var cDivs = 0;
    for (var i = 1; i <= num; i++) {
        if (num % i === 0) cDivs++;
    }

    if (cDivs === 2) {
        divRes.innerHTML = "🟢 <strong>" + num + " MHz es Frecuencia Prima</strong>.<br>Canal puro y libre de ruido.";
    } else {
        divRes.innerHTML = "❌ <strong>" + num + " MHz es Frecuencia Compuesta</strong>.<br>Frecuencia propensa a sufrir interferencias.";
    }
}

function calcularResonanciaPuente() {
    var input = document.getElementById("tramosPuente");
    var n = parseInt(input.value);
    var divRes = document.getElementById("resPuentes");

    if (isNaN(n) || n <= 0) {
        divRes.innerHTML = "<span style='color:red;'>Error: Ingrese tramos válidos.</span>";
        return;
    }

    var pa = 0, pb = 1, pc = 0, txtEst = "";
    for (var i = 1; i <= n; i++) {
        var amp = (i === 1) ? pb : (pc = pa + pb, pa = pb, pb = pc, pb);
        var dOnda = 0;
        for (var j = 1; j <= amp; j++) {
            if (amp % j === 0) dOnda++;
        }

        if (dOnda === 2) {
            txtEst += "<p>Tramo " + i + " (" + amp + " Hz) -> <span style='color:red; font-weight:bold;'>⚠️ PICO PRIMO: ¡Fatiga Estructural!</span></p>";
        } else {
            txtEst += "<p>Tramo " + i + " (" + amp + " Hz) -> Onda estable: Seguro.</p>";
        }
    }
    divRes.innerHTML = txtEst;
}