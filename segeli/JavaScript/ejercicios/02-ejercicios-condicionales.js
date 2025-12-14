let nombre = "manuel"
let estudent = nombre

estudent = nombre ? console.log("manuel") : console.log("no esta tu nombre")

let usuario = "manuel"
let contraseña = 123456

if (usuario == "manuel" && contraseña == 123456){
    console.log("Haz ingresado")
}else{
    console.log("Acceso denegado")
}

let numero = 0

if (numero >= 1){
    console.log(`el ${numero} es un numero positivo`)
}else if (numero == 0) {
    console.log("el numero es 0")
}else if (numero < 0){
    console.log(`el ${numero} es un numero es negativo`)
}else{
    console.log("se debe ingresar solo numeros")
}


let name = "juan"
let edad = 19

if (edad >= 18){
    console.log(`${name} puede votar es mayor de edad`)
}else{
    console.log(name, " no puede votar, es menor de edad. puede votar en ", 18 - edad , " años")}

let tipo = (edad >= 18) ? "es adulto" : "es menor de edad"
console.log(tipo)

let mes = 1
let diasMes
let estacion1 =
(mes >=9 && mes <=12)? "primavera" :
(mes >= 1 && mes <= 3)? "verano":
(mes >= 4 && mes <= 6)? "otoño":
(mes == 7 || mes == 8 )? "invierno" : "mes invalido";
console.log (estacion1)

if (mes == 1 || mes == 3 || mes == 5 || mes ==7 || mes == 8 || mes == 10 || mes == 12 ){
    diasMes = 31
}else if (mes == 2){
    diasMes = 28
}else {
    diasMes = 30
}
console.log("El mes ", mes ," tiene ", diasMes, " dias.")

//swicth

let idioma = "KK"
let saludo

switch (idioma){
    case "Español":
        saludo = "Hola, como estas"
        break
    case "Ingles":
        saludo = "hellow, how are you"
        break
    default: 
        saludo = "Ingrese un idioma correcto"
}
console.log(saludo)

let estacion
switch (mes){
    case 1:
        estacion = "verano"
        break
    case 2:
        estacion = "verano"
        break
    case 3:
        estacion = "verano"
        break
    case 4:
        estacion = "otoño"
        break
    case 5:
        estacion = "otoño"
        break
    case 6:
        estacion = "otoño"
        break
    case 7:
        estacion = "invierno"
        break
    case 8:
        estacion = "invierno"
        break
    case 9:
        estacion = "primavera"
        break
    case 10:
        estacion = "primavera"
        break
    case 11:
        estacion = "primavera"
        break
    case 12:
        estacion = "primavera"
        break
    default:
        estacion = "mes incorrecto"
}
console.log (estacion)

