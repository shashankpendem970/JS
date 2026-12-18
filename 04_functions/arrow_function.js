const user={
    username:"hitesh",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to webiste`)
        console.log(this)//this refers to current context
    }
}
user.welcomeMessage()
user.username="ram"
user.welcomeMessage()

console.log(this)//refers to current context {}

//In JavaScript, the global object is an object 
// that provides access to globally available variables, functions, and built-in features.

//In a browser, the global object is called window.

function mad(){
    console.log(this)//it refers to a global object in a function
}
mad()

function chai(){
    username="sunny"
    console.log("")
}


//++++++++++++++++++ Declaration of Arrow Function +++++++++++++++++++++++++//
const code = ()=>{
    username="Deepak"
    console.log(this.username)// this get an error
}


const addNumbers = (num1 ,num2)=>{
    return num1+num2
}
console.log(40,29)

//their is an another method 

const add = (num1,num2) => (num1+num2) //but () must important
// () paranthesis mean there is no need of writing return type
// {} brackets require a return type
console.log(add(34,35))

//problem occurs when you written a object
const sum = (num1,num2) =>({name:"shashank"})
console.log(sum())