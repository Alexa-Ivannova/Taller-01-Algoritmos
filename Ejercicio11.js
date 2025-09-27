function asignarEquipo() {
    let nombre = document.getElementById("nombre").value;
    let cedula = document.getElementById("cedula").value;
    let edad = Number(document.getElementById("edad").value);

    let equipo = "";

    if (edad >= 25 && edad <= 40) {
        equipo = "Profesionales";
    } else if (edad >= 18 && edad <= 24) {
        equipo = "Aficionados";
    } else if (edad >= 12 && edad <= 17) {
        equipo = "Novatos";
    } else {
        equipo = "No puede ser asignado a ningún equipo";
    }

    let mensaje = "Jugador: " + nombre + ", Cédula: " + cedula + "\nEquipo: " + equipo;
    document.getElementById("resultado").innerText = mensaje;
}
