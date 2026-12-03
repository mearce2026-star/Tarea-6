/* =========================================================
   PARTE 1: ARREGLOS (listas de elementos)
   ========================================================= */

let animales = ["Perro", "Gato", "Loro"];
console.log("Arreglo inicial:", animales);


// 1. length (PROPIEDAD)
// Dice cuántos elementos tiene el arreglo.
console.log("1. length:", animales.length); // 3


// 2. push() (MÉTODO)
// Agrega un elemento AL FINAL del arreglo.
animales.push("Conejo");
console.log("2. push:", animales); // ["Perro", "Gato", "Loro", "Conejo"]


// 3. pop() (MÉTODO)
// Quita el ÚLTIMO elemento y te lo devuelve.
let quitado = animales.pop();
console.log("3. pop quitó a:", quitado); // "Conejo"
console.log("   Arreglo ahora:", animales); // ["Perro", "Gato", "Loro"]


// 4. unshift() (MÉTODO)
// Agrega un elemento AL INICIO del arreglo.
animales.unshift("Tortuga");
console.log("4. unshift:", animales); // ["Tortuga", "Perro", "Gato", "Loro"]


// 5. shift() (MÉTODO)
// Quita el PRIMER elemento y te lo devuelve.
let primero = animales.shift();
console.log("5. shift quitó a:", primero); // "Tortuga"


// 6. join() (MÉTODO)
// Une todos los elementos en un solo texto, con el separador que elijas.
let texto = animales.join(" - ");
console.log("6. join:", texto); // "Perro - Gato - Loro"


// 7. includes() (MÉTODO)
// Responde true o false si el elemento existe en el arreglo.
console.log("7. includes Gato:", animales.includes("Gato")); // true
console.log("   includes León:", animales.includes("León")); // false


// 8. indexOf() (MÉTODO)
// Dice en qué posición está el elemento (empieza en 0). Si no existe, da -1.
console.log("8. indexOf Gato:", animales.indexOf("Gato")); // 1


// 9. map() (MÉTODO)
// Recorre el arreglo y crea OTRO arreglo transformando cada elemento.
let enMayusculas = animales.map(function (a) {
  return a.toUpperCase();
});
console.log("9. map:", enMayusculas); // ["PERRO", "GATO", "LORO"]


// 10. filter() (MÉTODO)
// Crea OTRO arreglo solo con los elementos que cumplan una condición.
let largos = animales.filter(function (a) {
  return a.length > 4;
});
console.log("10. filter (más de 4 letras):", largos); // ["Perro"]


// 11. forEach() (MÉTODO)
// Ejecuta una acción por cada elemento (sin crear un arreglo nuevo).
console.log("11. forEach:");
animales.forEach(function (a, i) {
  console.log("    Posición " + i + ": " + a);
});


/* =========================================================
   PARTE 2: TEXTOS (strings)
   ========================================================= */

let animal = "Elefante";
console.log("\nTexto inicial:", animal);


// 12. length (PROPIEDAD)
// En un texto, cuenta cuántos caracteres tiene.
console.log("12. length del texto:", animal.length); // 8


// 13. toUpperCase() (MÉTODO)
// Convierte todo el texto a mayúsculas.
console.log("13. toUpperCase:", animal.toUpperCase()); // "ELEFANTE"


// 14. toLowerCase() (MÉTODO)
// Convierte todo el texto a minúsculas.
console.log("14. toLowerCase:", animal.toLowerCase()); // "elefante"


// 15. slice() (MÉTODO)
// Corta una parte del texto: desde la posición inicial hasta antes de la final.
console.log("15. slice(0, 4):", animal.slice(0, 4)); // "Elef"


// 16. replace() (MÉTODO)
// Reemplaza una parte del texto por otra.
console.log("16. replace:", animal.replace("Elefante", "Jirafa")); // "Jirafa"


// 17. split() (MÉTODO)
// Divide un texto en un arreglo, usando un separador.
let frase = "vaca,oveja,cerdo";
console.log("17. split:", frase.split(",")); // ["vaca", "oveja", "cerdo"]


/* =========================================================
   PARTE 3: OBJETOS
   ========================================================= */

// Un objeto guarda datos con nombre (propiedad: valor).
// Las propiedades que ves con el punto son las que TÚ defines.
let mascota = {
  nombre: "Firulais",
  especie: "Perro",
  edad: 3,
  hacerSonido: function () {
    console.log("    " + this.nombre + " dice: ¡Guau!");
  },
};

console.log("\nObjeto:", mascota);

// 18. Propiedades del objeto
console.log("18. nombre:", this.nombre); // "Firulais"
console.log("    edad:", mascota.edad); // 3

// 19. Métodos del objeto (funciones que tú creas dentro)
console.log("19. hacerSonido():");
mascota.hacerSonido(); // "Firulais dice: ¡Guau!"

// 20. Agregar o cambiar propiedades
mascota.edad = 4;
mascota.color = "Marrón";
console.log("20. objeto modificado:", mascota);