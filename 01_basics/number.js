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

console.log(Math.abs(-4))

console.log(Math.round(4.67))

console.log(Math.ceil(4.3))


// ***** the most important method is random
// Math.random() generates a random number between 0 and 1
console.log(Math.random())
//trick
console.log(Math.random()*10) 
//there is chance we can get 0 also because 0.012*10 ==0.12
//to avoid this we 1 to the number so that the number between 1 to 10 only
console.log((Math.random()*10)+1)

console.log(Math.floor(Math.random()*10))

// we can limit the range
const min=10
const max=20

console.log(Math.floor(Math.random()*(max-min+1))+min)
