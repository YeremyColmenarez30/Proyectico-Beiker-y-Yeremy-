export default class Cl_mTienda {
    constructor() {
        this.tienda = [];
    }
    agregarProducto({ producto, callback, }) {
        // Validar que el producto no tenga errores
        let error = producto.error();
        if (error) {
            callback(error);
            return;
        }
        // Validar que no se repita el teléfono
        let existe = this.tienda.find((t) => t.codigo === producto.codigo);
        if (existe) {
            callback("El código del producto ya está registrado.");
            return;
        }
        this.tienda.push(producto);
        callback(false);
    }
    listar() {
        let lista = [];
        this.tienda.forEach((producto) => {
            lista.push(producto.toJSON());
        });
        return lista;
    }
}
