let num1="33"

let into_number1=Number(num1)
console.log(into_number1)
console.log(typeof(into_number1))

let num2="33abc"

let into_number2=Number(num2)
console.log(into_number2)
console.log(typeof(into_number2))

let num3=null

let into_number3=Number(num3)
console.log(into_number3)
console.log(typeof(into_number3))

let num4=undefined

let into_number4=Number(num4)
console.log(into_number4)
console.log(typeof(into_number4))

let num5=true

let into_number5=Number(num5)
console.log(into_number5)
console.log(typeof(into_number5))


/* Note:
 "33" => 33
 "33abc" =>NaN (Not a Number)
 null => 0
 undefined => NaN (Not a Number)
 true => 1 , false => 0

*/


// Boolean values

let val=1

let booleanval=Boolean(val)
console.log(booleanval)

let value="djijj"

let booleanvalue=Boolean(value)
console.log(booleanvalue)

let num=null

let booleannum=Boolean(num)
console.log(booleannum)


/* Boolean values
1 => true
0 => false
"" => false
"sunny" => true
undefined => false
null => false
*/


// String

let sol=true
let stringsol=String(sol)
console.log(stringsol)

/*
string can convert anything 
*/

