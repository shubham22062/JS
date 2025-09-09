let score = "33ab"
console.log(typeof score);
console.log(typeof (score));


let valueInNumber = Number(score)

//console.log(typeof valueInNumber);
//"33"=>33
//"33abc"=>NaN

// true=>1; false=>0;


let isLoggedIn = "shubham"

let booleanIsLogged = Boolean(isLoggedIn)
//console.log(booleanIsLoggedIn);

// 1=>true ;0=>false

// " "=>false;
// "shubha" => true;

let someNumber = 33
let stringSomeNumber = String(someNumber);
console.log(typeof (stringSomeNumber));


// ***********************************operations****************************

let value = 3
let negValue = -value
console.log(negValue)


let str1 = "hello"
let str2 = "world"
console.log(str1 + str2)

console.log(1 + 2)
console.log('1' + 2)


let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
++gameCounter;
console.log(gameCounter);

//https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion