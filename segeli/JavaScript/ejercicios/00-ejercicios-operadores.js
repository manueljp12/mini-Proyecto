let a = 4
let b = 10

console.log (a + b)
console.log (a - b)
console.log (a * b)
console.log (a / b)
console.log (a ** b)
console.log (a % b)


console.log(a += 2)
console.log(a -= 2)
console.log(a *= 2)
console.log(a /= 2)
console.log(a **= 2)
a++
console.log (a)

b--
console.log(b)

// a = 17
// b = 9

console.log(a > b)
console.log(a < b)
console.log(a >= 17)
console.log(a == 17)
console.log (a === 17)
console.log (a === "17")
console.log (a !== 18)

console.log(a > b && b < a)
console.log(a > b || b > a)
console.log(a > b && b > a || b < a )
console.log(!(a > b || b > a))

let abanicoGira = true
abanicoGira ? console.log("si gira") : console.log("esta dañado")


let x = 10
let y = 20

resultado = x + y 
console.log(resultado)

if ((x + y) <= 30 || y > 30 ) {
    console.log("verdadero")
} else 
    console.log("falso");
    
if ((x + y) > 30 || y > 30 ) {
    console.log("verdadero")
} else 
    console.log("falso")