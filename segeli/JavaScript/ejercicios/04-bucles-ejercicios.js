//crear un blucle que imprima los numeros del 1 al 20
for(let i = 1; i <=20; i++){
    console.log(i)
};

//crear un blucle que sume todos los numeros del 1 al 100 y muestre su resultado
let suma = 0
for(let i = 1; i <= 100; i++){
    suma += i
} console.log(suma)

//crear un bucle que imprima todos numeros pares entre 1 y 50
//con el for
for(let i = 0; i <= 50; i++){
     if(i % 2 === 0){
        console.log(i)
     }
}
//con el while
let i = 0;
while(i <= 50){
    if(i % 2 === 0){
        console.log(i)
    }i++
}

//otra forma con el for
for(e = 0; e <= 50; e += 2){
    console.log(e)
}

// Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola
let listado = ["manuel", "juan", "carlos", "jhon"]

for (let valor of listado){
    console.log(valor)
}


//escribe un bucle que cuente el numero de vocales en una cadena de texto
let cadenaTest = "hola como estas"

const vocales = "aeiouAEIOU"

let contador = 0

for (let i = 0; i < cadenaTest.length; i++){
    if (vocales.includes(cadenaTest[i])){
        contador++;
    }
        

}
console.log("hay ", contador," vocales" )

// dado un array de nuemros, usa un bucle para multiplicar todos los numeros y mostrar el producto
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9] 

let producto = 1
//opcion 1

/*for (let i = 0; i < numeros.length; i++){
    producto *= numeros[i]
}
console.log("producto = ", producto)*/

//opcion 2

//con for of

for(const numero of numeros){
    producto *= numero

}
console.log("producto = ", producto)

//escribe un bucle que imprima la tabla de multiplicar del 5


for (let e = 0; e <= 10; e++){
    console.log(5, " x ", e, " = ",5*e)
}

i = 0
while (i <= 10){
    console.log( 5, " x ", i, " = ", 5*i)
    i++
}

//usa un bucle para invertir una cadena de texto
const texto = "hola mundo"
let invertida = ""



for (let i = texto.length - 1; i >= 0;i--){
    invertida += texto[i] 
}
console.log("texto invertida: ", invertida)

/*
¿Cómo funciona?

Empezamos desde el último índice de la cadena (texto.length - 1).

Vamos retrocediendo uno a uno con i--.

En cada vuelta agregamos el carácter actual a la nueva cadena invertida.*/

//con for of
let invert = ""
for (const letra of texto){
    invert = letra + invert
}
console.log("texto invertida: ", invert)


// con while
let alreves = ""
let t = texto.length - 1
while (t >= 0){
    alreves += texto[t]
    t--
}
console.log("texto invertida: ", alreves)

// usa un bucle para generar los primeros 10 numeros de la secuencia de Fibonacci

function Fibonacci(n){
    const secuencia = [0, 1];

    for (let i =2; i < n; i++){
        secuencia.push(secuencia[i - 1] + secuencia[i - 2])
    }

    return secuencia;

}
console.log(Fibonacci(10))

//dado un array de numero, usa un bucle para crear un nuevo array que contenga solo los numeros mayores a 10

let num = [1, 5, 10, 42, 5, 25, 3, 36]
const mayores10 = []
for(let i = 0; i< num.length; i++){
    if (num[i] > 10){
        mayores10.push(num[i])
    }
}
console.log(mayores10)