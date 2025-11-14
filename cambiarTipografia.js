// Familias de fuente disponibles
const fuentes = [
    'Poppins, sans-serif',
    'Arial, sans-serif',
    'Georgia, serif',
    'Courier New, monospace',
    'Times New Roman, serif',
    'Verdana, sans-serif'
];

// Índice actual
let indiceFuente = 0;

// Función para aplicar la fuente seleccionada
function aplicarFuente() {
    document.body.style.fontFamily = fuentes[indiceFuente];
}

// Función para cambiar a la siguiente fuente
function siguienteFuente() {
    indiceFuente++;
    if (indiceFuente >= fuentes.length) indiceFuente = 0;
    aplicarFuente();
}

// Función para cambiar a la fuente anterior
function fuenteAnterior() {
    indiceFuente--;
    if (indiceFuente < 0) indiceFuente = fuentes.length - 1;
    aplicarFuente();
}