//Map

//declaracion
let myMap = new Map()
console.log(myMap)

//inicializacion
myMap = new Map([
    ["name", "manuel"],          //consta de una clave(keys)y un valor (keys, valor)
    ["apellido", "perez"],                                          //(keys, valor)
    ["edad", 25],                                                   //(keys, valor)
])
console.log(myMap)

//metodos y propiedades

//set
myMap.set("alias", "costeño")   //si no esta la keys agreda un nuevo dato
console.log(myMap)

myMap.set("alias", "cucho")     //si la keys esta solo actualiza el valor
console.log(myMap)

//get

console.log(myMap.get("name"))  //consulta el valor de la keys( clave) 

//has
console.log(myMap.has("name")) //comprueba si existe o no una keys (false or true)

//delete
myMap.delete("alias")       //elimina la keys y su valor
console.log(myMap)

//keys
console.log(myMap.keys())       //no retorna todas las keys que hay 

//values
console.log(myMap.values())     //no retorna todos los valores

//entries
console.log(myMap.entries())    //muestra todas las keys y sus valores
//size
console.log(myMap.size)         //muestra cual es el tamaño o cantas keys hay

//clear
myMap.clear()       //borra todos los datos asignados
console.log(myMap)

