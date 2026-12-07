console.log(2+3)
console.log("3"+2+2)
console.log(2+2+"3")
console.log(2+"3"+2)

let fn="Pendem"
let ln=' shashank'
console.log(fn+ln)

//suprised conversion
console.log(+true) //it become 1
console.log(+"") //it become 0


//worst code ever and ever
let num1,num2,mum3
num1=num2=num3= 2+3
console.log(num1)
console.log(num2)
console.log(num3)

let gameCounter=100
gameCounter++
console.log(gameCounter)


let x = 3;


console.log(`x:${++x}, y:${++x}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"