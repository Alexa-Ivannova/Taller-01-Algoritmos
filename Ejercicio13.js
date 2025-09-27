function verificarMonitor() {
    let promedio = Number(document.getElementById("promedio").value);
    let antecedentes = document.getElementById("antecedentes").value.toLowerCase();

    let mensaje = "";

    if (promedio > 4.0 && antecedentes === "no") {
        mensaje = "El estudiante puede ser monitor.";
    } else {
        mensaje = "El estudiante NO puede ser monitor.";
    }

    document.getElementById("resultado").innerText = mensaje;
}
