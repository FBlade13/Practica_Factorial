function calcularFactorial() {

    let entrada = prompt("Ingrese un número:");
    let numeroIngresado = Number(entrada);

    if (isNaN(numeroIngresado)) {
        alert("Error: número inválido");
        return;
    }

    let numeroFactorial = 1;

    for (let i = 1; i <= numeroIngresado; i++) {
        numeroFactorial *= i;
    }


    document.getElementById("resultado").innerText =
        "El factorial es: " + numeroFactorial;
}