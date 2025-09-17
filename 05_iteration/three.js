//for of

//['' '' '']
//{{},{},{}}

// for...of is a loop used to iterate (go through) values of an iterable object.

// Iterable objects = arrays, strings, sets, maps, etc.

//  It gives you the values directly, unlike for...in (which gives keys/indexes).

// for (const element of iterable) {
//     //use element
// }

const arr = [1, 2, 3, 4, 6]

for (const num of arr) {
    console.log(num);
}

const greeting = "Hello World!"

for (const greet of greeting) {
    console.log(`Each chhar is ${greet}`)
}


//maps
//  What is a Map?

// A Map is a built-in object in JavaScript that stores key–value pairs.

// Similar to an object {}, but more powerful.

//  Think of it like a dictionary where each word (key) has a meaning (value).

//  Key Features of Map

// Stores key–value pairs.

// Keys can be of any type (string, number, object, boolean, function, etc.).

// Maintains the insertion order (items stay in the order you add them).

// Has special methods like .set(), .get(), .delete(), .has(), .size.


const map = new Map()

map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")



//console.log(map)

for (const [key, value] of map) {
   // console.log(key, ':-', value);
}


const myObject = {
    game1: "NFS",
    game2:"Spideman"
}

for (const [key, value] of myObject) {
    console.log(key, ':-', value);
}
// This does not work because:

// for...of only works on iterable objects (like arrays, strings, Maps, Sets).