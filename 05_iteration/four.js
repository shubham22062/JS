// for In loop;

// for...in is a loop that iterates over the keys (property names) of an object.

// Works only for objects, not arrays directly (though it can loop over array indices).


//syntaxx

// for (const key in object) {
//     //use key
//     console.log(key, object[key]);
// }

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift:'swift by apple'
}


for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
}

const progmming = ['js', 'rb', 'py', 'java', 'cpp']

for (const key in progmming) {
    console.log(progmming[key])
}



const map = new Map();
map.set('IN', "India")
map.set('USA', "United State of America")

for (const key in map) {
    console.log(key);
}