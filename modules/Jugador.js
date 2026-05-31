/**
 * @module jugador
 */


/**
 * @class Jugador
 * Representa un jugador en el juego, gestionando su nombre, puntos, inventario, salud máxima y salud actual.
 * Incluye métodos para añadir productos, calcular daño y defensa total, y mostrar la información del jugador.
 */
export class Jugador {
    /** @property {string} nombre - El nombre del jugador. */
    nombre;
    /** @property {number} ataque - El ataque base del jugador. */
    ataque;
    /** @property {number} defensa - La defensa base del jugador. */
    defensa;
    /** @property {number} puntos - Los puntos de gracia acumulados por el jugador. */
    puntos;
    /** @property {Producto[]} inventario - Array de productos en el inventario del jugador. */
    inventario;
    /** @property {number} saludMax - La salud máxima (vida) del jugador. */
    saludMax;
    /** @property {number} salud - La salud actual del jugador. */
    salud;
    /** @property {number} dinero - El dinero (monedas) disponible del jugador. */
    dinero;

    /**
     * Crea una nueva instancia de Jugador.
     *
     * @constructor
     * @param {string} nombre - El nombre del jugador.
     * @param {number} [ataque=0] - El ataque base del jugador.
     * @param {number} [defensa=0] - La defensa base del jugador.
     * @param {number} [vida=100] - La vida inicial del jugador.
     */
    constructor(nombre, ataque = 0, defensa = 0, vida = 100) {
        this.nombre = nombre;
        this.ataque = ataque;
        this.defensa = defensa;
        this.puntos = 0;
        this.inventario = [];
        this.saludMax = vida;
        this.salud = vida;
        this.dinero = 500;
    }

    /**
     * Añade un producto al inventario del jugador, clonando el artículo para evitar referencias compartidas.
     * 
     * @method añadirProducto
     * @param {Producto} articulo - El artículo a añadir al inventario.
     * @returns {void}
     */
    añadirProducto(articulo) {
        
        this.inventario.push(structuredClone(articulo));
    }

    /**
     * Calcula el daño total sumando los bonos de ataque de todos los artículos en el inventario.
     * 
     * @getter
     * @returns {number} El daño total calculado.
     */
    get danoTotal() {
        let total = this.ataque;
        this.inventario.forEach(articulo => {
            if (articulo.bonus && articulo.bonus.ataque > 0) {
                total += articulo.bonus.ataque;
            }
        });
        return total;
    }

    /**
     * Calcula la defensa total sumando los bonos de defensa de todos los artículos en el inventario.
     * 
     * @getter
     * @returns {number} La defensa total calculada.
     */
    get defensaTotal() {
        let total = this.defensa;
        this.inventario.forEach(articulo => {
            if (articulo.bonus && articulo.bonus.defensa > 0) {
                total += articulo.bonus.defensa;
            }
        });
        return total;
    }

    /**
     * Genera una representación HTML de la información del jugador, incluyendo nombre, vida, puntos, poder de ataque, defensa e inventario.
     * 
     * @method mostrarJugador
     * @returns {string} Cadena HTML con la información del jugador.
     */
    mostrarJugador() {
        return `
        ✧ <strong>Nombre:</strong> ${this.nombre}<br>
        ❂ <strong>Vida:</strong> ${this.salud}/${this.saludMax}<br>
        ✦ <strong>Puntos de Gracia:</strong> ${this.puntos}<br>
        <strong>dinero:</strong> ${this.dinero}<br>
        ⚔ <strong>Poder de Ataque:</strong> ${this.danoTotal}<br>
        ⛨ <strong>Defensa Total:</strong> ${this.defensaTotal}<br>
        ☉ <strong>Inventario:</strong> ${
            this.inventario.length > 0
            ? this.inventario.map(item => item.nombre).join(', ')
            : 'Vacío'
        }
        `;
    }

}