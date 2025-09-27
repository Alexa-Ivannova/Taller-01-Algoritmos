function mejorPeor() {
    let est1 = Number(document.getElementById("est1").value);
    let est2 = Number(document.getElementById("est2").value);
    let est3 = Number(document.getElementById("est3").value);

    // Determinar mejor
    let mejor = est1;
    let peor = est1;

    if (est2 > mejor) {
        mejor = est2;
    }
    if (est3 > mejor) {
        mejor = est3;
    }

    // Determinar peor
    if (est2 < peor) {
        peor = est2;
    }
    if (est3 < peor) {
        peor = est3;
    }

    let mensaje = "Notas: Est1=" + est1 + ", Est2=" + est2 + ", Est3=" + est3 + "\n";
    mensaje += "Mejor rendimiento: " + mejor + "\n";
    mensaje += "Peor rendimiento: " + peor;

    document.getElementById("resultado").innerText = mensaje;
}
