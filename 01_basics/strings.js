const name='shashank'
const repocount=30

console.log(`I am ${name} and my repo count ${repocount}`)

let peru=new String("Bharath")

//we can perfrom various operation on a string
console.log(peru.charAt(3))
console.log(peru.toLowerCase())
console.log(peru.toUpperCase())
console.log(peru.length)

const sub_peru=peru.substring(0,4) //(include,exclude)
console.log(sub_peru)

const sub_peru1=peru.slice(-7,-1) //(negative indexing supports)
console.log(sub_peru1)

const newstring="   deepak   "
console.log(newstring)
console.log(newstring.trim())

console.log(newstring.trimStart())
console.log(newstring.trimEnd())

//important in url encoding
const url="https://shashank.com/shashank%20pendem"
console.log(url.replace("%20",".-."))
//important method to identify or not a particlar character is there or not in string

console.log(url.includes("s"))

const newstringone="shashank-bharath-deepak-yashwanth"

//a string can be splitted into an array based the condition 
// or value you want to split
console.log(newstringone.split("-"))
console.log(newstring.bold())