function intercambiar() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);

    if (numero2 > numero1 && numero2 > numero3) {
        let temp = numero1;
        numero1 = numero2;
        numero2 = numero3;
        numero3 = temp;
    }

    let mensaje = "Número 1: " + numero1 + "\n";
    mensaje += "Número 2: " + numero2 + "\n";
    mensaje += "Número 3: " + numero3;

    document.getElementById("resultado").innerText = mensaje;
}
