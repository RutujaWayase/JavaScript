// Function to find the length of the longest substring without repeating characters

let str = "abcabcbb";
let charMap = {};
let start = 0;
let maxLength = 0;
let longestSubstring = "";

for (let i=0; i < str.length; i++) {
    let char = str[i];
    if(charMap[char] !== undefined && charMap[char] >= start) {
        start = charMap[char] + 1;
    }
    charMap[char] = i;
    let currentLength = i - start +1;
    if(currentLength > maxLength){
        maxLength = currentLength;
        longestSubstring = str.substring(start, i+1);
    }
}
console.log(longestSubstring);
console.log(maxLength);