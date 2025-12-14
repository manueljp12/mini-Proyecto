// operadores

// Operadores Aritmeticos

let a = 5
let b = 2

console.log( a + b)     //suma
console.log( a - b)     //resta
console.log( a / b)     //division
console.log( a * b)     //multiplicacion
console.log( a ** b)    //exponente
console.log( a % b)     //modulo 

a++ //incremento
console.log(a)

//decreser, decremento, restarle uno o retroceder uno
b--
console.log(b)



//operadores de asignacion

let myVariable = 2
console.log(myVariable)

//se le asigna el varol colocado adicional al que ya tenia
myVariable += 4
myVariable -= 4
myVariable /= 4
myVariable *= 4
myVariable **= 4

console.log(myVariable)

//Operadores de Comparacion
console.log(a)
console.log(a < b)
console.log(a > b)
console.log(a >= b)
console.log(a <= b)
console.log(a == b) //compara igualdad por valor
console.log(a === a) //igualdad de identidad (tipo y valor)
console.log(a === 6)
console.log(a == "6") //compara igualdad de valor
console.log(a === "6") // compara igualdad de tipo y valor
console.log(a != 6)  //a es distinto a 6
console.log(0 == false)
console.log(1 == true)
console.log(2 == false)
console.log(2 == true)
console.log(0 == true)
console.log(1 == false)
console.log(0 == "")
console.log(0 == " ")
console.log(0 == '')
console.log(0 == ' ')
console.log( 0 == "hola")
console.log(0 === "")  //compara tipo y valor
console.log (undefined == null) //compara igualdad del valor
console.log (undefined === null) //compara igualdad por tipo y valor

//truthy values (valores verdaderos)
/*son todos los numeros positivos y negativos menos el cero
todas las cadenas de texto menos las vacias
todos los boolean true*/



// falsy values (valores falsos)
/*0 
BigInt(0)
0n
null
undefined
NaN
boolean false */


//operadores logicos
/* and (&&) tiene que cumplirce en anvas partes
*/

const age = 6
console.log(age > 1 && age < 10) //se cumple por ende es verdadero
console.log(age < 4 && age > 10)  //no se comple por ende es falso
console.log(age > 1 && age > 10)  // se cumple una pero la otra no por ende es falsa

/*or(||) si una de las las comparaciones es correcta entonces es true(verdadera)
*/
console.log(age > 1 || age < 10) //se cumple en ambos por ende es verdadero
console.log(age < 4 || age > 10)  //no se comple en ninguno por ende es falso
console.log(age > 1 || age > 10)  //se cumple una de las dos comparaciones por ende es true

/* not (!) para negar*/
console.log(!(age < 4 || age > 10))
console.log(!(age < 4 && age > 10)) 

//Operadores Ternarios
/*permiten escribir una condicion */
/*"?" (si se cumple) ":" (si no se cumple) */

const llueve = true
llueve ? console.log ("Esta Lloviendo") : console.log("no esta lloviendo")