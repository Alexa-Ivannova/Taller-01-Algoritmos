function verificarNumero() {
    let numero = document.getElementById("numero").value;
    numero = Number(numero);
    let mensaje = "";

    if (numero > 0) {
        mensaje = "El número es mayor que 0.";
    } else {
        mensaje = "El número no es mayor que 0.";
    }

    document.getElementById("resultado").innerText = mensaje;
}
