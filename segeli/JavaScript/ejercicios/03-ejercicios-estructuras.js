let animales = []    //creacion del array

animales = ["vaca", "chivo", "perro", "gato", "cerdo"]      //insertar datos al array
console.log(animales)

animales.push("gallina")                    //inserta datos al final
console.log(animales)

animales.unshift("gallo")                   //inserta datos al principio
console.log(animales)

animales.splice(2, 1)           //apartir de la 3ra posision borra 1 dato
console.log(animales)



//declaracion de Set
let libros = new Set()

//Iniciar Set
libros = new Set(["dark note", "tarzan", "el coronel", "plabo escobar", "hoja en blanco" ])
console.log(libros)

//agregar datos
libros.add("yupi taizon")
libros.add("Tarzan")
console.log(libros)

libros.delete("hoja en blanco")
console.log(libros)


//declarar map

let mes = new Map([
    [1, "enero"],
    [2, "febrero"],
    [3, "marzo"],
    [4, "abril"],
    [5, "mayo"],
    [6, "junio"]
])
console.log(mes)



//comprobar si el mes numero 5 existe e imprimer en consola (false or true)
console.log(mes.has(5))

mes.set("verano", ["enero", "febrero", "marzo"])
console.log(mes)


let person = []

person = ["manuel", "perez" , 25]
console.log(person)

let persona = new Set (person)
console.log(persona)

let datos = new Map([])
console.log(datos)

datos.set("datos", persona)
console.log(datos)


