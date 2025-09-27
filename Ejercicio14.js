function determinarNivel() {
    let sueldo = Number(document.getElementById("sueldo").value);
    let anios = Number(document.getElementById("anios").value);

    let nivel = 0;

    if (sueldo < 500 && anios < 4) {
        nivel = 1;
    } else if (sueldo >= 501 && sueldo <= 1000 && anios < 4) {
        nivel = 2;
    } else if (anios > 10) {
        nivel = 3;
    } else if (anios >= 5 && anios <= 9 && sueldo < 2000) {
        nivel = 4;
    } else {
        nivel = 0;
    }

    let mensaje = "Nivel del empleado: " + nivel;
    document.getElementById("resultado").innerText = mensaje;
}
