let nombre = "manuel"
let edad = "19"
let presentacion = "mi nombre es " + nombre + " tengo " + edad + " años"
console.log("mi nombre es " + nombre + " tengo " + edad + " años")
console.log(presentacion)
console.log(`Mi nombre es ${nombre}, tengo ${edad} años`)

console.log(presentacion.length)

console.log(presentacion.replace(/ /g, "-")) //el (/ /g) remplaza todos los datos que coincidan en la cadena de texto y lo combia
console.log(presentacion.includes("mi"))
console.log(presentacion.includes("manuel")) //verifica si incluye o no el dato en expecifico
console.log(presentacion.includes("quien"))

console.log(presentacion.toUpperCase()) // combierte en mayuscula el string
console.log(presentacion.toLowerCase()) //convierte en minuscula todo el string

console.log(!(presentacion.includes("5")))

console.log(nombre.slice(0, 6))

let saludo = `hola
mi nombre 
es:
manuel perez`
console.log(saludo)

console.log(presentacion.replace(/[aoue]/g, "i"))

console.log(nombre === edad)
console.log(nombre == edad)
console.log(nombre !== edad)

let name = "manuel"
let lastName = "perez"


if (name.length === lastName.lent){
    console.log("tienen la misma longitud")
}else{
    console.log("no tienen la misma longitud")
}
if(name.length !== lastName.length){
    console.log("la longitud si es diferente")
}else{
    console.log("la longitud no es diferente")
}

if (name.length === nombre.length){
    console.log("yes")
}else{
    console.log("not")
}