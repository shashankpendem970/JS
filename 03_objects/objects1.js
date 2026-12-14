const tinderUser=new Object();
//console.log(tinderuser)
//we can declare in another way 
//const tinderuser={}
console.log(tinderUser,'\n')
tinderUser.id="123abc"
tinderUser.name="shashank"
tinderUser.isloggedin=false
console.log(tinderUser,'\n')
 
const regularUser={
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"shashank",
            secondname:"pendem "
        }
    }
}
console.log(regularUser.fullname,"\n")

const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
//this is one way of using objects
const obj3={obj1,obj2}
console.log(obj3,"\n")
//combines all objets as single one 
const obj4=Object.assign({},obj1,obj2)
console.log(obj4,"\n")
//we can a speard operator
const obj5={...obj1,...obj2}
console.log(obj5,"\n")

//we can also access all the keys using loops
const tinder=tinderUser;
console.log(Object.keys(tinder)) 
//it give an array of all keys so that we can access it using for loop
console.log(Object.values(tinder),'\n\n')
//we can also access all the values as an array

//************** imp ****************//
//we can convert our object key-values into an array
console.log(Object.entries(tinder),'\n')

// we can also written objects in an array
const user=[
    {   name:"shashank",
        email:"sunny@gamil.com"},
    {   name:"bharath",
        email:"bunny@gamil.com"},
    {   name:"yashwanth",
        email:"minny@gamil.com"}
]
//acessing
console.log(user[0].email+'\n')

//++++++++++++++++++++ imp ++++++++++++++++++++++//
//we can aslo check weather a key value is present or not
console.log(user[0].hasOwnProperty("email"))
console.log(user[0].hasOwnProperty("gmail"))

//we can check weather a declared object is an object or not
console.log(tinder.constructor())

//all the properties and binded one obejct into another
let parent = {
    country: "India"
};

let child = Object.create(parent);
//it does not displays it gives answer when you needed
console.log(parent.isPrototypeOf(child));
console.log(child.country)


//Example 1: E-commerce website
//You can create a common user prototype and inherit its functionality.

let users = {
    login() {
        console.log("User logged in");
    }
};

let admin = Object.create(user);
let customer = Object.create(user);

console.log(user.isPrototypeOf(admin));    // true
console.log(user.isPrototypeOf(customer)); // true
//parent.isPrototypeOf(child)