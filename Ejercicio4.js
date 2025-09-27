function verificarClase() {
    let puntos = document.getElementById("puntos").value;
    puntos = Number(puntos);
    let mensaje = "";

    if (puntos > 2000) {
        mensaje = "Clase: Ejecutiva";
    } else if (puntos >= 1000) {
        mensaje = "Clase: Normal";
    } else {
        mensaje = "Clase: Económica";
    }

    document.getElementById("resultado").innerText = mensaje;
}
