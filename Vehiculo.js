class Vehiculo {
  constructor(nombre) {
    this.nombre = nombre;
  }

  mover() {
    console.log(`${this.nombre} se está moviendo.`);
  }
}

class Carro extends Vehiculo {
  mover() {
    console.log(`${this.nombre} acelera por la carretera.`);
  }
}

const miCarro = new Carro("Toyota");
miCarro.mover(); // Toyota acelera por la carretera.
