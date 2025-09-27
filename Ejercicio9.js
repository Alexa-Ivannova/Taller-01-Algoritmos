function estadoEstudiante() {
    let nota = Number(document.getElementById("nota").value);
    let mensaje = "";

    if (nota === 5.0) {
        mensaje = "EXCELENTE";
    } else if (nota >= 4.0 && nota < 5.0) {
        mensaje = "BUENO";
    } else if (nota >= 3.0 && nota < 4.0) {
        mensaje = "REGULAR";
    } else if (nota >= 0 && nota < 3.0) {
        mensaje = "DEFICIENTE";
    } else {
        mensaje = "Nota inválida";
    }

    document.getElementById("resultado").innerText = mensaje;
}
