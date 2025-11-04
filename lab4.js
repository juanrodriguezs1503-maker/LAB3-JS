//Ejercicio 1
class Vehiculo {
  
  marca = "";
  modelo = "";
  anio = "";

  obtenerDetalles() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.anio}`;
  }
}

class Carro extends Vehiculo {
  numeroPuertas = "";

  obtenerDetalles() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.anio}, Puertas: ${this.numeroPuertas}`;
  }
}

class Moto extends Vehiculo {
  cilindrada = "";

  obtenerDetalles() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.anio}, Cilindrada: ${this.cilindrada}cc`;
  }
}

let carro = new Carro();
carro.marca = "Ford";
carro.modelo = "Explorer";
carro.anio = 2010;
carro.numeroPuertas = 4;
console.log(carro.obtenerDetalles());

let moto = new Moto();
moto.marca = "Yamaha";
moto.modelo = "MT-07";
moto.anio = 2022;
moto.cilindrada = 689;
console.log(moto.obtenerDetalles());


//Ejercicio 2

class Empleado {
  nombre = "";
  edad = 0;
  salarioBase = 0;

  calcularSalario() {
    return this.salarioBase;
  }
}

class Gerente extends Empleado {
  bonificacion = 0;

  calcularSalario() {
    return this.salarioBase + this.bonificacion;
  }
}

class Desarrollador extends Empleado {
  lenguaje = "";

  calcularSalario() {
    return this.salarioBase; 
  }
}
let gerent = new Gerente();
gerent.nombre = "carlos";
gerent.edad = 50;
gerent.salarioBase = 5000000;
gerent.bonificacion = 2300000;
console.log(gerent.calcularSalario()); 

//Ejercicio 3


class Producto {
  nombre = "";
  precio = 0;
  marca = "";

  descripcion() {
    return `Producto: ${this.nombre}, Marca: ${this.marca}, Precio: $${this.precio}`;
  }
}

class Telefono extends Producto {
  almacenamiento = 0;
  ram = 0;

  descripcion() {
    return `${super.descripcion?.() || ""}, Almacenamiento: ${this.almacenamiento}GB, RAM: ${this.ram}GB`;
  }
}

class Laptop extends Producto {
  procesador = "";
  pulgadas = 0;

  descripcion() {
    return `${super.descripcion?.() || ""}, Procesador: ${this.procesador}, Pantalla: ${this.pulgadas}"`;
  }
}
let cel = new Telefono();
cel.nombre = "iphone";
cel.marca = "11";
cel.precio = 1200000;
cel.almacenamiento = 256;
cel.ram = 8;
console.log(cel.descripcion());

//Ejercicio 4


class Animal {
  nombre = "";
  edad = 0;

  emitirSonido() {
    console.log("El bebé hace:.");
  }
}

class Perro extends Animal {
  emitirSonido() {
    console.log("¡guau!");
  }
}

class Gato extends Animal {
  emitirSonido() {
    console.log("¡Miau!");
  }
}


