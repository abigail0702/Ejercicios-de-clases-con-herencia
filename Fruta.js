class Fruta {
  constructor(nombre) {
    this.nombre = nombre;
  }

  mostrar() {
    console.log(`${this.nombre} es una fruta.`);
  }
}

class Manzana extends Fruta {
  mostrar() {
    console.log(`${this.nombre} es una fruta roja y dulce.`);
  }
}

const miFruta = new Manzana("Manzana");
miFruta.mostrar(); // Manzana es una fruta roja y dulce.
