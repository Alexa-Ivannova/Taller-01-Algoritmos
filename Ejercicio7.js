function calcularPago() {
    let nombre = document.getElementById("nombre").value;
    let autos = Number(document.getElementById("autos").value);

    let base = 350;
    let comision = autos * 15;
    let bono = 0;
    if (autos > 15) {
        bono = 40;
    }

    let sueldoBruto = base + comision + bono;
    let impuesto = sueldoBruto * 0.25;
    let sueldoNeto = sueldoBruto - impuesto;

    let mensaje = "Vendedor: " + nombre + "\n";
    mensaje += "Sueldo bruto: $" + sueldoBruto + "\n";
    mensaje += "Impuesto: $" + impuesto + "\n";
    mensaje += "Sueldo neto: $" + sueldoNeto;

    document.getElementById("resultado").innerText = mensaje;
}
