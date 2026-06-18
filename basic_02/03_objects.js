// singleton
// Object.create

// object literals

const mysym = Symbol("key1")

const JsObject = {
    name: "umesh raghav",
    "full name": "Umesh Singh Raghav",
    email: "umeshraghav5678@gmail.com",
    [mysym]: "mykey1",
    location: "Mathura",
    age: 24,
    isloggedIn: false,
    lastLoginDay: ["Monday, Wednesday, Friday"]
}

console.log(JsObject.name)
console.log(JsObject["full name"])    // it is all time working
console.log(JsObject["lastLoginDay"])
console.log(JsObject[mysym])

JsObject.email = "umeshraghav@google.com"

console.log(JsObject.email)


JsObject.greeting = function(){
    console.log("Hello world this is good")
}

JsObject.greetingTwo = function(){
    console.log("This is second function")
}

console.log(JsObject.greeting())
console.log(JsObject.greetingTwo())
