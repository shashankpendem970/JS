//objects literals
const msym=Symbol("hero")
const users={
    name:"shashank",
    age:21,
    [msym]:"key1",
    gmail:"shashank@gmail.com",
    lastloggindays:['sat','mon']
}
//acessing can be done in two 
//normal way
console.log(users.gmail)
//professional way
console.log(users["gmail"])


console.log(users[msym])

//symbol()	-----  Creates a unique symbol
let id1 = Symbol("student");
let id2 = Symbol("student");

console.log(id1);
console.log(id2);

console.log(id1 === id2);

//changes can be done in a object
users.name="Bharath"
console.log(users)
//we can freeze the changes in obeject the changes are not able do 
//means value are not propagating
//Object.freeze(users)
users.name="yashwanth"
console.log(users)

//function in javascript
users.greeting=function(){
    console.log("Namaste Telangana")
}
console.log(users.greeting())