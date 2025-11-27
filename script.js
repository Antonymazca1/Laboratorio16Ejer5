let valor = document.getElementById("valor");
let numero = 0;

document.getElementById("btnSumar").addEventListener("click", function() {
    numero++;
    actualizarContador();
});

document.getElementById("btnRestar").addEventListener("click", function() {
    numero--;
    actualizarContador();
});

// Función para actualizar pantalla y color
function actualizarContador() {
    valor.textContent = numero;

    if (numero < 0) {
        valor.classList.add("negativo");
    } else {
        valor.classList.remove("negativo");
    }
}
