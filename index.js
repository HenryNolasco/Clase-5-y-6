const readline = require('readline');

// Crear interfaz para leer desde la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Función para mostrar el menú
function mostrarMenu() {
  console.log('\n=== MENÚ DE EJERCICIOS ===');
  console.log('1. Calcular promedio de tres notas');
  console.log('2. Convertir kilómetros a millas');
  console.log('3. Calcular costo total de una compra');
  console.log('4. Salir');
  
  rl.question('\nSeleccione una opción (1-4): ', (opcion) => {
    switch(opcion) {
      case '1':
        ejercicio1();
        break;
      case '2':
        ejercicio2();
        break;
      case '3':
        ejercicio3();
        break;
      case '4':
        console.log('¡Hasta luego!');
        rl.close();
        break;
      default:
        console.log('Opción no válida. Por favor, seleccione una opción del 1 al 4.');
        mostrarMenu();
        break;
    }
  });
}

// Ejercicio 1: Calcular promedio de tres notas
function ejercicio1() {
  console.log('\n--- Ejercicio 1: Calcular promedio de tres notas ---');
  
  rl.question('Ingrese la primera nota: ', (nota1) => {
    rl.question('Ingrese la segunda nota: ', (nota2) => {
      rl.question('Ingrese la tercera nota: ', (nota3) => {
        // Convertir a números
        const n1 = parseFloat(nota1);
        const n2 = parseFloat(nota2);
        const n3 = parseFloat(nota3);
        
        // Validar que sean números
        if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
          console.log('Error: Por favor ingrese números válidos.');
          ejercicio1();
          return;
        }
        
        // Calcular y mostrar el promedio
        const promedio = (n1 + n2 + n3) / 3;
        console.log(`El promedio de las notas es: ${promedio.toFixed(2)}`);
        
        // Volver al menú
        mostrarMenu();
      });
    });
  });
}

// Ejercicio 2: Convertir kilómetros a millas
function ejercicio2() {
  console.log('\n--- Ejercicio 2: Convertir kilómetros a millas ---');
  
  rl.question('Ingrese la cantidad en kilómetros: ', (km) => {
    // Convertir a número
    const kilometros = parseFloat(km);
    
    // Validar que sea un número
    if (isNaN(kilometros)) {
      console.log('Error: Por favor ingrese un número válido.');
      ejercicio2();
      return;
    }
    
    // Convertir a millas (1km = 0.621371mi)
    const millas = kilometros * 0.621371;
    console.log(`${kilometros} km equivalen a ${millas.toFixed(2)} millas`);
    
    // Volver al menú
    mostrarMenu();
  });
}

// Ejercicio 3: Calcular costo total de una compra
function ejercicio3() {
  console.log('\n--- Ejercicio 3: Calcular costo total de una compra ---');
  
  rl.question('Ingrese el precio unitario del producto: ', (precio) => {
    rl.question('Ingrese la cantidad de productos comprados: ', (cantidad) => {
      // Convertir a números
      const p = parseFloat(precio);
      const c = parseInt(cantidad);
      
      // Validar que sean números válidos
      if (isNaN(p) || isNaN(c) || p < 0 || c < 0) {
        console.log('Error: Por favor ingrese valores válidos (números positivos).');
        ejercicio3();
        return;
      }
      
      // Calcular y mostrar el costo total
      const costoTotal = p * c;
      console.log(`El costo total de la compra es: $${costoTotal.toFixed(2)}`);
      
      // Volver al menú
      mostrarMenu();
    });
  });
}

// Iniciar la aplicación
console.log('Bienvenido al programa de ejercicios en Node.js');
mostrarMenu();