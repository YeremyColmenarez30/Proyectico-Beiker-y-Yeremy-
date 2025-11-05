export interface iProducto {
    nombre: string;
    codigo: string;
    precio: number;
}   

export class Cl_mProducto {
        private _nombre: string = "";
        private _codigo: string = "";
        private _precio: number = 0;
 constructor({
    nombre,
    codigo,
    precio,
  }: {
     nombre: string;
    codigo: string;
    precio: number;
  }) {
    this.nombre = nombre;
    this.codigo = codigo;
    this.precio = precio;
  }
  set nombre(nombre: string) {
    this._nombre = nombre.trim().toUpperCase();
  }
  get nombre(): string {
    return this._nombre;
  }
  set codigo(codigo: string) {
    this._codigo = codigo.trim();
  }
  get codigo(): string {
    return this._codigo;
  }
  set precio(precio: number) {
    this._precio = +precio.toFixed(2)   ;
  }
  get precio(): number {
    return this._precio;
  }
  error(): string | false {
    // Validar nombre
    if (this._nombre.length === 0) return "El nombre no puede estar vacío.";
    // Validar codigo
    if (this._codigo.length === 8) return "El codigo no puede estar vacío.";

    return false;}
  toJSON(): iProducto {
    return {
      nombre: this._nombre,
      codigo: this._codigo,
      precio: this._precio
    };
  }
}
