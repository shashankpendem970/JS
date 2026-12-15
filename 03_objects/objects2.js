// Destructure the objects
const course={
    coursename:"Java-Script",
    price:999,
    courseIntructor:"Deepak"
}
//normally we can retrive using this
console.log(course.coursename,'\n');
//we can also using a different method
const {coursename}=course
console.log(coursename,'\n');
//the custom name be. given using this operator
const {courseIntructor:Instructor}=course
console.log(Instructor)

//Destructuring in JavaScript is a way to take values 
// from an array or object and store them in separate variables easily.
//. Array Destructuring
//Normally, you access array elements using their index.

//+++++++++++++++ Without destructuring: +++++++++++++++++++++//
let fruits = ["Apple", "Banana", "Mango"];

let a = fruits[0];
let b = fruits[1];
let c = fruits[2];
console.log('\n',"Without destructuring:",'\n')
console.log(a); // Apple
console.log(b); // Banana
console.log(c); // Mango

//************************ With destructuring: **********************//

let fruit = ["Apple", "Banana", "Mango"];

let [x, y, z] = fruit;
console.log('\n',"With destructuring:",'\n')
console.log(x); // Apple
console.log(y); // Banana
console.log(z); // Mango


//Object Destructuring
//Suppose you have a user object.

//++++++++++++++++++++++++ Without destructuring: +++++++++++++++++++++++//
let user = {
    name: "Shashank",
    age: 21,
    city: "Hyderabad"
};

let name = user.name;
let age = user.age;
let city = user.city;
console.log('\n',"Without destructuring:",'\n')
console.log(name);
console.log(age);
console.log(city);

//**************************** With destructuring: ************************//

let user1 = {
    name1: "Shashank",
    age1: 21,
    city1: "Hyderabad"
};

let { name1:m, age1:ag, city1:ci } = user1;
console.log('\n',"With destructuring:",'\n')
console.log(m);
console.log(ag);
console.log(ci);

//+++++++++++++++++ API's +++++++++++++++++++//
//generally api data is in the json format (at present)
//{
//    "name":"hitesh",
//    "coursename":"js-in-hindi",
//    "price":"free"
//}

// also in the arrays
//[{},{},{},{}] like this