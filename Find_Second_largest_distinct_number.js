// Solution 1 => Using for loop (Without sorting)
let arr = [12, 35, 1, 10, 34, 1];
let largest = -Infinity;
let secondLargest = -Infinity;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
        secondLargest = arr[i];
    }
}
if (secondLargest === -Infinity) {
    console.log("There is no second largest distinct number.");
} else {
    console.log("Second largest distinct number:", secondLargest);
}

// Solution 2 => Using Set and sorting sort()
let arr2 = [12, 35, 1, 10, 34, 1];
let uniqueArr = [...new Set(arr2)];
uniqueArr.sort((a,b) => b -a);
if(uniqueArr.length >= 2){
    console.log("Second largest: ", uniqueArr[1]);
}else{
    console.log("There is no second largest distinct number.");
}

// Solution 3 => Using Math.max()
let arr3 = [12, 35, 1, 10, 34, 1];
let largestnumber = Math.max(...arr3);
let secondLargestNumber = Math.max(...arr3.filter(num => num !== largestnumber));
console.log("Second largest distinct number:", secondLargestNumber);