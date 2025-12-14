//1. comentario de una linera

/* 2. comentario
de varias
lineas*/

//3. declarar variables con los valore asociados a todos los tipos de datos primitivos

//string
let nombre0 = "manuel";
let apellidos = "perez"
//number
let edad = 20       //entero
let altura = 1.25   //decimal

//boolean
let manuel = true
let perez = false

//undefined
let nombre2

//null
let nombre1 = null

// symbol
let miNombre = Symbol("manuel")

//BigInt
let numberBig = BigInt(54645654656465645654654654656465565465654655)
let numberBig2 = 324165165165165165165616213232322112313231231232132132121n

console.log(nombre0 )
console.log( edad)
console.log( nombre1)
console.log ( manuel)
console.log( nombre2)
console.log( miNombre)
console.log( numberBig)

console.log(typeof nombre0 )
console.log(typeof edad)
console.log(typeof nombre1)
console.log (typeof manuel)
console.log(typeof nombre2)
console.log(typeof miNombre)
console.log(typeof numberBig)

// 4. MODIFICA LOS VALORES POR OTROS DEL MISMO TIPO


apellidos = "paez"

console.log(apellidos)

años = String(edad)
console.log(typeof edad)


const persona = {nombre: "manuel", apellido: "paez", edad: 25, ciudad: "pivijay" }
console.log(`Hola mi nombre es ${persona.nombre}, tengo ${persona.edad} y soy de ${persona.ciudad}`)

const persona2 = {...persona}
persona2.nombre = "Juan"
persona2.apellido = "Diaz"
persona2.edad = 18
persona2.ciudad = "Santa Marta"

console.log(`${"Hola mi nombre es " + persona.nombre + " " + persona.apellido + ", tengo " + persona.edad + " y soy de " + persona.ciudad}`)
console.log(`Hola mi nombre es ${persona2.nombre}, tengo ${persona2.edad} y soy de ${persona2.ciudad}`)

console.log(persona2)