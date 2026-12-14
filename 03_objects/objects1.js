const tinderUser=new Object()
//console.log(tinderuser)
//we can declare in another way 
//const tinderuser={}
console.log(tinderUser)
tinderUser.id="123abc"
tinderUser.name="shashank"
tinderUser.isloggedin=false
console.log(tinderUser)

const regularUser={
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"shashank",
            secondname:"pendem "
        }
    }
}
console.log(regularUser.fullname)

const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
//const obj3={obj1,obj2}
const obj3=Object.assign(obj1,obj2)//combines all objets as single one
console.log(obj3)