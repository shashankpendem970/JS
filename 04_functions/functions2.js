function shoppingCart(...num1){
    return num1
}
console.log(shoppingCart(200))
console.log(shoppingCart(200,300,300))
//we can convert as a array using spread operator ...num1
console.log(shoppingCart(300,200,400,500))

//we can also pass an object aslo
const person={
    username:"shashank",
    price:999
}
function handleOject(anyOject){
    return `Username is ${anyOject.username} and price is ${anyOject.price}`
}
console.log(User(person));
//we can aslo pass directly an oject also
console.log(
    handleOject({
        username:"Surya",
        price:53289
    })
)