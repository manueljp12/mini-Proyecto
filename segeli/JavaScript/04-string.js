//cadenas de texto

// concatenación de cadenas
let nombre = "manuel"
let saludo = "!hola, " + nombre
console.log(saludo)
console.log(typeof saludo)

//longitud
console.log(saludo.length)

//acceso a caracteres
console.log(saludo[0])
console.log(saludo[1])
console.log(saludo[2])

//metodos comunes
console.log(saludo.toUpperCase()) // transforma la cadena de testo todo a mayusculas
console.log(saludo.toLowerCase()) // transforma toda la cadena de testo a minusculas
console.log(saludo.indexOf("manuel")) //muesta el numero de indice donde empiecza la palabra
console.log(saludo.includes("manuel"))
console.log(saludo.includes("hola"))  // comprueba si incluye la palabra especificada
console.log(saludo.includes("perez"))
console.log(saludo.slice(0, 5))  //muestra los datos que estan incluide en ese rango de index

console.log(saludo.replace("manuel", "Manuel Perez"))  //comprueba si existe un dato y lo remplaza por el insertado
console.log(saludo.replace(/ /g, "-")) //el (/ /g) remplaza todos los datos que coincidan en la cadena de texto y lo combia
console.log(presentacion.replace(/[aoue]/g, "i")) //el /[]/g remplaza todos los caracteres que esten dentro de la cadena de texto

//template literals (planillas literales)
/* `` al usar estascomillas lee el salto de lineas en un texto
*/
let prueba = `!hola, estoy
aprendiendo JavaScript`
console.log(prueba)

console.log(`¡hola, ${nombre} !`) //interpolar una variable

let edad = 19

console.log(`mi nombre es ${nombre} y tengo ${edad} años.`)