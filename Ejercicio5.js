function intercambiar() {
    let a = Number(document.getElementById("valorA").value);
    let b = Number(document.getElementById("valorB").value);

    if (a > b) {
        let cambiar = a;
        a = b;
        b = cambiar;
    }

    let mensaje = "A = " + a + ", B = " + b;
    document.getElementById("resultado").innerText = mensaje;
}
