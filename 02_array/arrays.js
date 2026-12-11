const arr=[2,3,4,5,6]
console.log(arr[0])
const my_hero=["shaktiman",'batman','ram']
console.log(my_hero[0])

//another way of decalring array
const my_arr=new Array(1,2,3,4,5,6,7,8)
console.log(my_arr[2])

//methods of array
my_arr.push(89)
console.log(my_arr)
//pop remove the last element
console.log(my_arr.pop())
console.log(my_arr)

//******* important but not */
my_arr.unshift(120)
console.log("using unshift we can insert the elements at first")
console.log(my_arr) // which insert a element at the first of the array

//we can remove the first element in the array using shift
my_arr.shift()
console.log(my_arr)

//we can check directly using includes if an element is present are not in the array
console.log(my_arr.includes(9))

//we can convert an array into a string
const new_arr=my_arr.join()
console.log(new_arr)
console.log(typeof(new_arr))

//slice or splice
const myn1=my_arr.slice(2,4)// 4 is excluded
console.log(myn1)
console.log(my_arr) //there is no change in the array

//splice
const myn2=my_arr.splice(2,4)//it includes 4th index also
console.log(myn2)
console.log(my_arr)//important point splice will breaks the array and adds it

