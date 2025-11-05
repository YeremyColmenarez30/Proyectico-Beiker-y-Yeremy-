import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
export default class Cl_vTienda extends Cl_vGeneral {
    constructor() {
        super({ formName: "agenda" });
        this.btAgregarProducto = this.crearHTMLButtonElement("btAgregarProducto", {
            onclick: () => this.agregarProducto(),
        });
        this.divProductosRegistrados = this.crearHTMLElement("divProductosRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarGruposRegistrados(),
        });
    }
    mostrarGruposRegistrados() {
        var _a;
        this.divProductosRegistrados.innerHTML = "";
        let tienda = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.ProductosRegistrados();
        if (!tienda)
            return;
        tienda.forEach((producto) => {
            this.divProductosRegistrados.innerHTML += `<tr>
            <td>${producto.nombre}</td>
            <td>${producto.codigo}</td>
            <td>${producto.precio}</td>
        </tr>`;
        });
    }
    agregarProducto() {
        let nombre = prompt("Ingrese el nombre del producto:");
        if (!nombre)
            return;
        let codigo = prompt("Ingrese el codigo del producto:");
        if (!codigo)
            return;
        let precioStr = prompt("Ingrese el precio del producto:");
        if (!precioStr)
            return;
        let precio = Number(precioStr); // Convert the string to a number
        if (isNaN(precio)) { // Check if the conversion failed
            alert("Invalid price");
            return;
        }
        this.controlador.agregarProducto({
            productoData: {
                nombre: nombre,
                codigo: codigo,
                precio: precio
            },
            callback: (error) => {
                if (error)
                    alert(error);
                this.refresh();
            },
        });
    }
}
