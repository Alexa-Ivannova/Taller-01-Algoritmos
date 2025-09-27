function calcular() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);

    // Máximo
    let max = numero1;
    if (numero2 > max) {
        max = numero2;
    }
    if (numero3 > max) {
        max = numero3;
    }

    // Mínimo
    let min = numero1;
    if (numero2 < min) {
        min = numero2;
    }
    if (numero3 < min) {
        min = numero3;
    }

    // Promedio
    let promedio = (numero1 + numero2 + numero3) / 3;

    let mensaje = "Máximo: " + max + "\n";
    mensaje += "Mínimo: " + min + "\n";
    mensaje += "Promedio: " + promedio;

    document.getElementById("resultado").innerText = mensaje;
}
