//+++++++++++++ important +++++++++++++++++++++//
const marvel_heros=['ironman','spiderman','loki']
const dc_heros=["batman",'shaktiman','kali']
//marvel_heros.push(dc_heros)
console.log(marvel_heros)


//it was adding array inside a array
//to get a separate array we use concat method
const my_heros=marvel_heros.concat(dc_heros)
console.log(my_heros)

// what we get these kind of array 
const all_my_heros=[...my_heros,...dc_heros]
console.log(all_my_heros)

//very important one
const another_array=[2,3,4,[4,3],[5,6],[7,[7,8,9]]]
console.log( another_array)
//we can make a normal array
const new_another_array=another_array.flat(Infinity)
//we can give deafult value or depth of it
console.log(new_another_array)

//we can use many methods
//we can weather it is an array or not
console.log(Array.isArray(another_array))
//there is a method we can converte string to array
const char_array=Array.from("shashank")
console.log(char_array)
//we cant convert the object to arrays
//there is an another method to convert any string to array
const new_arr=Array.of(2,34,56)
console.log(new_arr)