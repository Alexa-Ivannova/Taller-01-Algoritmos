function calcularNota() {
    let parcial1 = Number(document.getElementById("parcial1").value);
    let parcial2 = Number(document.getElementById("parcial2").value);
    let examenFinal = Number(document.getElementById("examenFinal").value);

    let nota = parcial1 * 0.3 + parcial2 * 0.3 + examenFinal * 0.4;
    let mensaje = "Nota final: " + nota.toFixed(2) + ". ";

    if (nota >= 3.2) {
        mensaje = mensaje + "Aprobó.";
    } else {
        mensaje = mensaje + "No aprobó.";
    }

    document.getElementById("resultado").innerText = mensaje;
}
