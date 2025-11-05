import { iProducto } from "./Cl_mProducto.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vTienda extends Cl_vGeneral {
  private btAgregarProducto: HTMLButtonElement;
  private divProductosRegistrados: HTMLDivElement;
  constructor() {
    super({ formName: "agenda" });
    this.btAgregarProducto = this.crearHTMLButtonElement("btAgregarProducto", {
      onclick: () => this.agregarProducto(),
    });
    this.divProductosRegistrados = this.crearHTMLElement(
      "divProductosRegistrados",
      {
        type: tHTMLElement.CONTAINER,
        refresh: () => this.mostrarGruposRegistrados(),
      }
    ) as HTMLDivElement;
  }
  mostrarGruposRegistrados() {
    this.divProductosRegistrados.innerHTML = "";
    let tienda = this.controlador?.ProductosRegistrados();
    if (!tienda) return;
    tienda.forEach((producto: iProducto) => {
      this.divProductosRegistrados.innerHTML += `<tr>
            <td>${producto.nombre}</td>
            <td>${producto.codigo}</td>
            <td>${producto.precio}</td>
        </tr>`;
    });
  }
  agregarProducto() {
    let nombre = prompt("Ingrese el nombre del producto:");
    if (!nombre) return;
    let codigo= prompt("Ingrese el codigo del producto:");
    if (!codigo) return;
   let precioStr = prompt("Ingrese el precio del producto:");
if (!precioStr) return;
let precio = Number(precioStr); // Convert the string to a number
if (isNaN(precio)) { // Check if the conversion failed
    alert("Invalid price");
    return;
}
    this.controlador!.agregarProducto({
      productoData: {
        nombre: nombre,
        codigo: codigo,
        precio: precio
      },
      callback: (error: string | false) => {
        if (error) alert(error);
        this.refresh();
      },
    });
  }
}
