function calcularPasajes() {
    let saldo = document.getElementById("saldo").value;
    saldo = Number(saldo);
    let precioPasaje = 1700;
    let cantidad = 0;
    let total = saldo;

    while (total >= precioPasaje) {
        cantidad = cantidad + 1;
        total = total - precioPasaje;
    }

    let mensaje = "Puede comprar " + cantidad + " pasajes.";
    if (cantidad < 2) {
        mensaje = mensaje + " Recargue su tarjeta.";
    }

    document.getElementById("resultado").innerText = mensaje;
}
