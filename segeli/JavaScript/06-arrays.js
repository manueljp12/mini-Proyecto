//formar de crear un array
//recomendado la primera opcion se puede hacer lo mismo 
persona = []                //sirve para ingresar datos directos
persona1 = new Array()      //si se ingresa un solo numero reserva un espacio en esa posicion

//metodos comunes
persona3 = []

// push (es para ingresar datos en el array)
persona3.push("Manuel")
persona3.push("Perez")
persona3.push(25)
persona3.push(1)
console.log(persona3)

// unshift(agrega datos al principio de el array)
persona3.unshift("pivijay", "magdalena")

//pop 
persona3.pop()              //elimina el ultimo elemento del array
let hijos = persona3.pop()
console.log(hijos)        //(elimina el ultimo elemento del array y lo devuelve a consola)
console.log(persona3)

//shift(elimina el primer elemento)
persona3.shift()            //elimina el primer elemento del array
console.log(persona3.shift())       //elimina el primer elemento del array y lo devuelve
let apellido = persona3.shift()
console.log(apellido)

//borrar

persona3 = []           // iniciarlo de nuevo es la mejor opcion de borrarlo
persona3.length = 0     // otra forma aunque sin el (= 0) sirve para ver la longitud del array 

persona3.push("Manuel", 'Perez', 25, 1)

//slice
let persona4 = persona3.slice(1,3)

console.log(persona3)
console.log(persona4)

//splice

persona4.splice(0,1)        //apartir el primer numero indicado,
                            //borra la cantidad de datos asignado en el dato despues de la coma
console.log(persona4)

persona = ["manuel", "perez", 25]

persona.splice(1,2,"paez",1,"pivijay")      /*ademas de eliminar los datos indicado, del ercer dato en adelante
                                agrega los datos indicados*/
console.log(persona)