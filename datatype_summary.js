// premitive datatypes
//number,boolean,symbol,null,undefined,string,BigInt

const id=Symbol('123')
const idname=Symbol('123')
console.log(id)
console.log(idname==id)

const num=234923589283758245567n//javascript automatically use big int default
console.log(num)

console.log(typeof(num))
//Reference or (Non-premitive)
// array,object,functions