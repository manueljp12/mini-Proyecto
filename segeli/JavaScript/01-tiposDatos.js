//tipos de datos primitivos
// Cadena de texto (string)
/* se representan con las comillas 
*/
{
let nombre = "manuel"  // "manuel" - esto es una cadena de texto
let nombre1 = 'manuel'  // 'manueñ' - tambien se usa con ''
let nombre2 = `manuel`  // ` ` igual para definis cadena de testo
}

// Numero (number)
{
let edad = 17           //enteros
let mediaEdad = 15.2    //decimal
}
//Booleanos (boolean)
//solo se representa de dos formas - verdadero (true) falso(false)
{let estudiante = true
let profesor = false}

//Undefined
//variables no definidas

{let edad         //se declara la variable pero no se le da un valor
console.log (edad) }

// null
/* se sabe que tiene un valor pero no sabemos
que valor tiene en ese momento */
let perro = null          //se declara la variable y se coloca un valor null
console.log (perro)

// symbol
/* es un valor unico e inmutable
se usa mas que todo para identificadores unicos*/
let mysymbol = Symbol("my simbolo")

//BigInt
//un numero entero muy grande

let numeroGrande = BigInt(653132132132154165165161656165165485241849616523184981656326548132312416565165165)
// otra forma de representarlo es con una "n" al final
let numeroGrande2 = 112323123231232313231321584165106846541916156756165168165651684198916515178n