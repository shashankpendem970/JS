const score=100
console.log(score)
const money=new Number(2000)
console.log(money)

console.log(money.toString().length)
//we can convert into float
console.log(money.toFixed(3))

const number=234.5687
console.log(number.toPrecision(5))

const value=100000000
//toLocalleString displays the American number system structure
//like 1000000 --> 1,000,000
console.log(value.toLocaleString())
//we can display in indian number system 100000 --> 1,00,000
console.log(value.toLocaleString('en-in'))
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.length)


//++++++++++++++++++++++ Maths ++++++++++++++++++++++++++++

//Math is library which provide mutliple built -in fucntion