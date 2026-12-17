var a= 300
if (true) {
    let a = 10;
    const b = 20;
    var c = 30;
}

// console. log (a);
// console.log(b);
console.log(a)


//+++++++++++ function example ++++++++++++++++++++++++//
function one(){
    const username="shashank"
    function two(){
        const website="youtube"
        console.log(username) //the username is treated as global variable
    }
    //console.log(website) scope of the function matters
    two()    
}
one()

//+++++++++++++ using if statement ++++++++++++++++++//
if(true){
    const username='shashank'
    if(username==='shashank'){
        const website="youtube"
        console.log(username)
    } 
    //console.log(website) gets error because of the block scope
}
//console.log(username) gets error because of the block scope




//+++++++++++++++++ MOST INTERSETING TOPIC ++++++++++++++++++++++++++++++++//
//in javascript variables are very POWERFULL because they can store anything
// examples: functions, json values

//addOne(3) no error
function addOne(num){
    return num+1
}
console.log(addOne(6))

//in this way we can declare
//addTwo(30) gives an error variable is not declared
const addTwo=function(num){
    return num+2
}
console.log(addTwo(9))

//coming to first addOne there is so scope we can call the function from anywhere
//but when it comes to addTwo it gives an error that variable your calling is not intialized