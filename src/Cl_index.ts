/* Se requiere una pequeña aplicación para una tienda que vende artículos deportivos,
* la cual permita gestionar un inventario de productos disponibles para la venta.
* Cada producto debe registrar los siguientes datos:
* - Nombre del artículo
* - Código único del producto
* - Precio en moneda local

* El código del producto debe cumplir con las siguientes condiciones:
* - Comenzar con alguno de los siguientes prefijos, según la categoría:
*   - "BAL" para balones
*   - "ROP" para ropa deportiva
*   - "CAL" para calzado
*   - "ACC" para accesorios
* - Tener una longitud total de 8 caracteres
* - Ejemplo válido: BAL12345, ROP67890

* El precio debe ser un número positivo mayor a cero, con hasta dos decimales.

* La APP debe permitir agregar nuevos productos y listar los artículos registrados.
* - No se deben repetir códigos de producto en el inventario.
* - Los tres datos son obligatorios para cada artículo.
*/ 

import Cl_controlador from "./Cl_controlador.js";
import Cl_mTienda from "./Cl_mTienda.js";
import Cl_vTienda from "./Cl_vTienda.js";   



export default class Cl_index {
  public modelo: Cl_mTienda;
  public vista: Cl_vTienda;
  constructor() {
    this.modelo = new Cl_mTienda();
    this.vista = new Cl_vTienda();
    let controlador = new Cl_controlador(this.modelo, this.vista);
    this.vista.controlador = controlador;
    this.vista.refresh();
  }
}
