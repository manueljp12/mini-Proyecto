//for
for (let i = 0; i < 5; i++){
    console.log(`hola ${i}`)
}

const numeros = [1, 2, 3, 4, 5, 6]
for (let i = 0; i < numeros.length; i++){
    console.log(`elemento: ${numeros[i]}`)
}

//while
let i = 0
while (i < 5 ){
    console.log(`hi ${i}`)
    i++
}

//do while     //obliga a ejecurtarce una vez
i = 6
do{
    console.log(`hi ${i}`)
    i++
}while(i < 5)

//for of
// sirve para recorrer valores de algo que sea iterable
myMap = new Map([
    ["name", "manuel"],         
    ["apellido", "perez"],                                          
    ["edad", 25],
])
for(let valor of myMap){
    console.log(valor)
}


//break y continue

for(let e = 0; e < 10; e++){
    if (e == 5){
        continue
    }
    console.log("hellow ", e)
}

for(let e = 0; e < 10; e++){
    if (e == 5){
        break
    }
    console.log("hello ", e)
}