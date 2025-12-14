// if, else if, else

//if (si)
let edad = 2


if (edad == 18){   //en el momento que esta condicion se cumpla ejecota lo siguiente
    console.log("mayor de edad") 
}

//else (si no) 
if(edad => 18 ){                        //en el momento que esta condicion se cumpla ejecota lo siguiente
    console.log("Es mayor de edad")
}else{                                  //si no se cumple lo anterio ejecuta lo siguiente
    console.log("Es menor de edad")
}

//else if (si no, si)

if (edad > 60 ){                                 //en el momento que esta condicion se cumpla ejecota lo siguiente
    console.log("es un adulto mayor")
}else if (edad >= 18 && edad < 30){              // si no se cumple la anterio mira si se cumple este
    console.log("es un joven mayor de edad")
}else if(edad >= 30 && edad < 50){              // si no se cumple la anterio mira si se cumple este
    console.log("es un adulto")
}else if(edad > 50 & edad < 60){                // si no se cumple la anterio mira si se cumple este
    console.log("es casi un adulto mayor")

}else{                                          //si no se cumple nada de lo anterio ejecuta lo siguiente
    console.log("es menor de edad")
}


//operadores ternarios [?(si se cumple), :(si no se cumple)]
edad > 18 ? console.log("es mayor de edad") : console.log("es menor de edad")

//a diferencia de los anteriores este se puede asignar a otra variables
adultos = edad > 18 ? "es mayor de edad" : "es menor de edad"
console.log(adultos)

if (adultos === "es mayor de edad"){
    console.log("ingresar")
}else{
    console.log("esta pagina es solo para adultos"
    )
}



//switch (es una alternativa para revisar condiciones que se verifican contra una misma variables)

let dia = 10
let nombreDia 

switch(dia){                        //verificar cual de todas las condiciones cumple lo de esta variable
    case 0:                         //cada variable se verifica con case
        nombreDia = "Lunes"
        break                       //cada comparacion de una variable se cierra con break
    case 1:
        nombreDia = "Martes"
        break
    case 2:
        nombreDia = "Miercoles"
        break
    case 3: 
        nombreDia = "Jueves"
        break
    case 4:
        nombreDia = "Viernes"
        break
    case 5:
        nombreDia = "Sabado"
        break
    case 6:
        nombreDia = "Domingo"
        break
    default:                                    //Si ninguna de las comparaciones se cumple ejecuta lo siguiente
        nombreDia = "Numero de dia incorrecto"
}
console.log(nombreDia)