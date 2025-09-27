function verificarNumero() {
    let numero = document.getElementById("numero").value;
    numero = Number(numero);
    let mensaje = "";

    if (numero > 0) {
        mensaje = "El número es mayor que 0. ";
    } else {
        mensaje = "El número no es mayor que 0. ";
    }

    if (numero % 2 === 0) {
        mensaje = mensaje + "Es par.";
    } else {
        mensaje = mensaje + "Es impar.";
    }

    document.getElementById("resultado").innerText = mensaje;
}
