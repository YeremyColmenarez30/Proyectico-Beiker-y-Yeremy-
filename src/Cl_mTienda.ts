import {Cl_mProducto, iProducto} from "./Cl_mProducto";

export default class Cl_mTienda {
  private tienda: Cl_mProducto[] = [];
  agregarProducto({
    producto,
    callback,
  }: {
    producto: Cl_mProducto;
    callback: (error: string | false) => void;
  }): void {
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
  listar(): iProducto[] {
    let lista: iProducto[] = [];
    this.tienda.forEach((producto) => {
      lista.push(producto.toJSON());
    });
    return lista;
  }
}
