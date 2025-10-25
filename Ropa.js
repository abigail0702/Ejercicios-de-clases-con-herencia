class Ropa {
  constructor(nombre) {
    this.nombre = nombre;
  }

  usar() {
    console.log(`Te pones la ${this.nombre}.`);
  }
}

class Camisa extends Ropa {
  usar() {
    console.log(`La ${this.nombre} es cómoda y de algodón.`);
  }
}

const miRopa = new Camisa("Camisa");
miRopa.usar(); // La Camisa es cómoda y de algodón.
