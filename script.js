// Función para el Sprint de Scrum
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    console.log("Modo cambiado");
}

// Prueba automatizada simple
function pruebaSuma(a, b) {
    return a + b;
}

// Esto simula tu prueba automatizada en la consola
console.log("Ejecutando prueba automatizada...");
if (pruebaSuma(2, 2) === 4) {
    console.log("PRUEBA PASADA: La suma es correcta.");
} else {
    console.error("PRUEBA FALLIDA");
}