class Verdura {
  constructor(nombre) {
    this.nombre = nombre;
  }

  mostrar() {
    console.log(`${this.nombre} es una verdura.`);
  }
}

class Zanahoria extends Verdura {
  mostrar() {
    console.log(`${this.nombre} es una verdura anaranjada y crujiente.`);
  }
}

const miVerdura = new Zanahoria("Zanahoria");
miVerdura.mostrar(); // Zanahoria es una verdura anaranjada y crujiente.
