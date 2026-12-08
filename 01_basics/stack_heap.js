// in javascript stack memory used my (premitive) datatypes
//there is no change in original memory it share a copy of the memory
let onename="ramu"
let twoname=onename
console.log(twoname)

//i was making changes
twoname="geetha"
console.log(onename)
console.log(twoname)
//you can observe  here


//Heap memory used by (Non-premitive)Refeernce dataypes 
//there is change in original memory it share a copy of the memory
//heap shares it original value

let oneperson={
    "name":"ramu",
    "email":"s@gmail.com"
}
let twoperson=oneperson
console.log(twoperson)
//when I chnage in twoperson that changes automaticall done in oneperson also
//means heap memory will share the original memory location 

