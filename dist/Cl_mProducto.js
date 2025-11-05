export class Cl_mProducto {
    constructor({ nombre, codigo, precio, }) {
        this._nombre = "";
        this._codigo = "";
        this._precio = 0;
        this.nombre = nombre;
        this.codigo = codigo;
        this.precio = precio;
    }
    set nombre(nombre) {
        this._nombre = nombre.trim().toUpperCase();
    }
    get nombre() {
        return this._nombre;
    }
    set codigo(codigo) {
        this._codigo = codigo.trim();
    }
    get codigo() {
        return this._codigo;
    }
    set precio(precio) {
        this._precio = +precio.toFixed(2);
    }
    get precio() {
        return this._precio;
    }
    error() {
        // Validar nombre
        if (this._nombre.length === 0)
            return "El nombre no puede estar vacío.";
        // Validar codigo
        if (this._codigo.length === 8)
            return "El codigo no puede estar vacío.";
        return false;
    }
    toJSON() {
        return {
            nombre: this._nombre,
            codigo: this._codigo,
            precio: this._precio
        };
    }
}
