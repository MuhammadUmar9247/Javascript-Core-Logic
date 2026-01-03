// // // Question number 01

// // function showDateTime(){
// //     var now = new Date();
// //     document.write(now);
// // }

// // showDateTime();

// // // Question number 02

// // function greetuser(firstName , lastName){
// // document.write("Hello"+firstName+" "+lastName)
// // }

// // greetuser("Muhammad" , "Umar");

// // // Question number 03


// // function addNumber(a,b){
// // return a+b;
// // }
// // var sum = addNumber(5,10);
// // document.write("Sum is"+sum);


// // // Question number 04

// // function calculator (num1 , num2 , operator){
// //     if(operator === "+") return num1+num2;
// //     if(operator === "-") return num1-num2;
// //     if(operator === "*") return num1*num2;
// //     if(operator === "/") return num1/num2;

// // }

// // document.write(calculator(10,5,"+"));

// // // Question number 05

// function square(num) {
//   return num * num;
// }

// document.write(square(4));


// // // Question number 06

// function factorial(num) {
//   var result = 1;
//   for (var i = 1; i <= num; i++) {
//     result = result * i;
//   }
//   return result;
// }

// document.write(factorial(5));

// // // Question number 07


// function counting(start, end) {
//   for (var i = start; i <= end; i++) {
//     document.write(i + "<br>");
//   }
// }

// counting(1, 10);


// // // Question number 08


// function calculateHypotenuse(base, perpendicular) {

//   function calculateSquare(x) {
//     return x * x;
//   }

//   var hypotenuse = Math.sqrt(
//     calculateSquare(base) + calculateSquare(perpendicular)
//   );

//   document.write("Hypotenuse is: " + hypotenuse);
// }

// calculateHypotenuse(3, 4);


// // // Question number 09

// function rectangleArea(width, height) {
//   return width * height;
// }

// document.write(rectangleArea(5, 10));

// ii)

// var w = 6;
// var h = 8;
// document.write(rectangleArea(w, h));


// // // Question number 10


// function isPalindrome(str) {
//   var reverse = str.split("").reverse().join("");
//   return str === reverse;
// }

// document.write(isPalindrome("madam"));


// // // Question number 11


// function capitalizeWords(str) {
//   var words = str.split(" ");
//   for (var i = 0; i < words.length; i++) {
//     words[i] = words[i][0].toUpperCase() + words[i].slice(1);
//   }
//   return words.join(" ");
// }

// document.write(capitalizeWords("the quick brown fox"));


// // // Question number 12



// function longestWord(str) {
//   var words = str.split(" ");
//   var longest = "";

//   for (var i = 0; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//       longest = words[i];
//     }
//   }
//   return longest;
// }

// document.write(longestWord("Web Development Tutorial"));



// // // Question number 13


// function countLetter(str, letter) {
//   var count = 0;
//   for (var i = 0; i < str.length; i++) {
//     if (str[i] === letter) {
//       count++;
//     }
//   }
//   return count;
// }

// document.write(countLetter("JSResourceS.com", "o"));


// // // Question number 14


// function calcCircumference(radius) {
//   var result = 2 * Math.PI * radius;
//   document.write("The circumference is " + result + "<br>");
// }

