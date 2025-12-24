// // chap 38 - 42 question 1 

// function power (a,b){
//     let result = 1;

//     for(let i = 0; i < b; i++){
//         result *= a;
//     }

//     return result;
// }

// console.log(power(5,2))

// chap 38 - 42 question 2

// function isLeapYear(year) {
//     if ( (year % 4 === 0 && year % 100 !== 0)) {
//         return true;
//     } else {
//         return false;
//     }
// }


// let year = prompt("Enter a year:");

// if (isLeapYear(year)) {
//     console.log(year + " is a leap year");
// } else {
//     console.log(year + " is not a leap year");
// }

// chap 38 - 42 question 3

// function Perimeter(a, b, c) {
//     return (a + b + c) / 2;
// }

// function triangleArea(a, b, c) {
//     let size = Perimeter(a, b, c);
//     let area = Math.sqrt(size - a) * (size - b) * (size - c);
//     return area;
// }

// console.log(triangleArea(3, 3, 3));


// chap 38 - 42 question 5

// let para = "my name is mustafa"

// let charIndex = -1

// console.log(para)

// // console.log(para.indexOf("r"))

// function myIndexOf(char){
//     for(let i = 0; i < para.length; i++){
//         if (para[i]== char){
//             charIndex=1;
//             break
//         }
//     }
//     console.log(char)
// }
