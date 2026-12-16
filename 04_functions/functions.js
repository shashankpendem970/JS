//function
function addNumber(number1 ,number2){
    console.log(number1+number2);
}

//function function_name(){
    //this is the function syntax
//}
const result=addNumber(345,10294);
console.log("Reslut:",result);

//if there is no retrun statement we will get Reslut: undefined

//function declaration is different 
function addSum(number1,number2){
    return number1+number2;
}
let r=addSum(3434,7689)
console.log("Result:",r)


//another method in return statement
function loginUserMessage(username)// or (username="sam")
{
    if(username===undefined)// or (!username)
    {
        console.log("please enter your name")
        return;
    }
    return `${username} just logged In`
}
console.log(loginUserMessage("SHASHANK HERO"));
//we get an output but it is undefined
console.log(loginUserMessage());