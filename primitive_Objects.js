//7 non primitive data type => Null, Number, String, Symbol, Undefined, Boolean, BigInt

//nn bb ss u - Primitive in JS

let a = null;
let b = 345;
let c = true; // can be false
let d = BigInt("567") + BigInt("3")
let e = "Harry"
let f = Symbol("I am a nice symbol")
let g
console.log(a, b, c, d, e, f, g);
console.log(typeof c);

// Objects in JS
//Object is non primitive data type and has key value pair
const item = {
    "John": true,
    "Mark": 20
}
console.log(item["Mark"]); 