// Count occurance of character 'A' in a string

let str = "JavaScript is a programming language AJAX";
let count = 0;

for(let i=0; i < str.length; i++){
    //if(str[i].toLowerCase() === 'a'){
    if(str[i].toUpperCase() === 'A'){

        count++;
    }
}
console.log("Occurrance of A: "+ count);