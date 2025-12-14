//Set

//declaracion
let persona1 = new Set()
console.log(persona1)

//inicializacion
let persona = new Set(["manuel", "perez", "25"])
console.log(persona)

//Metodos comunes

// add
persona.add("pivijay")  //solo agrega un dato
console.log(persona)

//delete
persona.delete("manuel")        // para borrar  pero solo si se le agrega el dato exacto
console.log(persona)

// has
console.log(persona.has("manuel"))  //verifica si existe o no existe el dato ingresado
console.log(persona.has("Perez"))   //y devuelve true or false

//size
console.log(persona.size)   // para ver la lungitos

//convertir un Set a array
let myArray = Array.from(persona)
console.log(myArray)

//convertir un array a Set

persona = new Set(myArray)
console.log(persona)


//no admiten duplicados
persona.add("perez")
persona.add("perez")
persona.add("Perez")  // asi si lo acepta porque tiene una mayuscula
console.log(persona)