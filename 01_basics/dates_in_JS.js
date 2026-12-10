//dates
//generally date are calculated in milliseconds 
const mydate=new Date()
console.log(mydate)
//it is not in structured format
console.log(mydate.toString())
//it displays in a string format like a thu dec 10 2026
console.log(mydate.toDateString())
console.log(mydate.toLocaleString())

//date is an object in javascript
console.log(typeof(mydate))

//we can customize our dates also
const mycreateddate=new Date(2023,0,23)
console.log(mycreateddate.toString())

console.log("My exact date & time right now :"+Date().toString())

//creatino can be done in mutliple formats
const datee=new Date("2026-01-24")
console.log(datee)
console.log(datee.toLocaleString())


//************************* we can create Time Stamps ******************//
 let TimeStamp=Date.now()
 console.log(TimeStamp) //this timestamp displays date in milliseconds
 //I have disscussed in the starting of this lecture wright
//we can convert the date into milliseconds also
console.log(mycreateddate.getTime())
//and also one more thing we can convert this timestamp into date and time also
console.log(Date(TimeStamp))

const my_date=new Date()
console.log(my_date.getDate())
console.log(my_date.getFullYear())
console.log(my_date.getMonth()+1)

newData