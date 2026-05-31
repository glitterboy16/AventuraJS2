/**
 * @constant {Intl.NumberFormat} EUR - Formateador de números para euros en formato español.
 * Utiliza Intl.NumberFormat para formatear valores como moneda en euros.
 */
export const EUR = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
});

/**
 * Genera una rareza aleatoria para un producto.
 * 
 * @function rarezaAleatoria
 * @returns {string} Una rareza aleatoria: 'comun', 'raro' o 'epico'.
 */
export function rarezaAleatoria() {
    const aleatorio = Math.floor(Math.random() * 3);
    if (aleatorio === 0) {
        return "comun";
    } else if (aleatorio === 1) {
        return "raro";
    } else return "epico";
}

/**
 * Genera un porcentaje de descuento aleatorio en múltiplos de 10, entre 10% y 100%.
 * 
 * @function descuentoAleatorio
 * @returns {number} Un porcentaje de descuento aleatorio (ej. 10, 20, ..., 100).
 */
export function descuentoAleatorio() {
    return Math.floor(Math.random() * 10) * 10 + 10;
}

/**
 * Muestra en consola cada elemento de un array aplicando una función de visualización.
 * 
 * @function mostrarArray
 * @param {Array} lista - El array de elementos a mostrar.
 * @param {Function} funcionMostrar - Función que recibe un elemento y retorna su representación como cadena.
 * @returns {void}
 */
export function mostrarArray(lista, funcionMostrar) {
    lista.forEach(item => console.log(funcionMostrar(item)));
}

/**
 * @constant {RegExp} regexNombreJugador - Valida el nombre del jugador: solo letras y espacios,
 * la primera letra en mayúscula y un máximo de 20 caracteres en total.
 */
export const regexNombreJugador = /^[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ ]{0,19}$/;

/**
 * @constant {RegExp} regexEntero - Valida que un valor sea un número entero positivo (incluido el 0).
 */
export const regexEntero = /^\d+$/;

/**
 * @constant {string} CLAVE_RANKING - Clave de LocalStorage donde se guarda el ranking de jugadores.
 */
export const CLAVE_RANKING = "ranking_angel";

/**
 * Guarda un nuevo registro en el ranking del LocalStorage, sin perder los anteriores.
 *
 * @function guardarRanking
 * @param {string} nombre - El nombre del jugador.
 * @param {number} puntuacion - La puntuación total del jugador (puntos + monedas).
 * @param {number} monedas - Las monedas totales del jugador.
 * @returns {void}
 */
export function guardarRanking(nombre, puntuacion, monedas) {
    const guardado = localStorage.getItem(CLAVE_RANKING);
    const ranking = guardado ? JSON.parse(guardado) : [];
    ranking.push({ nombre, puntuacion, monedas });
    localStorage.setItem(CLAVE_RANKING, JSON.stringify(ranking));
}

/**
 * Muestra por consola el ranking guardado en el LocalStorage, ordenado de mayor a menor puntuación.
 *
 * @function mostrarRanking
 * @returns {void}
 */
export function mostrarRanking() {
    const guardado = localStorage.getItem(CLAVE_RANKING);
    const ranking = guardado ? JSON.parse(guardado) : [];
    ranking.sort((a, b) => b.puntuacion - a.puntuacion);
    console.log("🏆 RANKING DE JUGADORES (" + ranking.length + " registros):");
    console.table(ranking);
}