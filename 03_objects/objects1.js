const tinderUser=new Object()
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
const tinder=tinderUser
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