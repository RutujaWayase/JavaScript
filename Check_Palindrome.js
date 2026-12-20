// Check if a string is a palindrome

//let str = "A man, a plan, a canal: Panama";
let str = "racecar";
let reverse = "";

for(let i = str.length -1; i >= 0 ; i--){
    reverse = reverse + str[i];
}
if(str === reverse){
    console.log("The string is a palindrome.");
} else {
    console.log("The string is not a palindrome.");
}

//Solution 2 => Using built-in methods
let str2 = "madam";
let reverse1 = str2.split("").reverse().join("");
if(str2 === reverse1){
    console.log("The string is a palindrome.");
}else {
    console.log("The string is not a palindrome.");
}