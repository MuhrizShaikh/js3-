// assignment 3  array 


    //   chapter 17 to 20 rest of the questions 

// q8 
// let studentNames = ["abs", "ali", "xyz];
// let studentScores = [320, 230, 480];
// let totalMarks = 500;

// for (let i = 0; i < studentNames.length; i++) {
//     let percentage = (studentScores[i] / totalMarks) * 100;
//     document.write("Score of " + studentNames[i] + " iabcs " + studentScores[i] + ". Percentage: " + percentage + "%<br>");
// }


// q9
// let colors = ["Red ", " Green ", " Blue"];
// document.write("<h3>  initial Array:</h3><p>" + colors.join(", ") + "</p>");

// part a add to beginning
// // 
// let addStart = prompt("Enter a color to add to the beginning:");
// colors.unshift(addStart);
// document.write("<h3>After adding to beginning:</h3><p>" + colors.join(", ") + "</p>");





// part b
// let addEnd = prompt("Enter a color to add to the end:");
// colors.push(addEnd);
// document.write("<h3>After adding to end:</h3><p>" + colors.join(", ") + "</p>");


// c. Add two to beginning
// colors.unshift("Purple", "Pink");

// document.write("<h3>After adding two to beginning:</h3><p>" + colors.join(", ") + "</p>");


// // d. Delete first
// colors.shift();
// document.write("<h3>After deleting the first color:</h3><p>" + colors.join(", ") + "</p>");

// // e. Delete last
// colors.pop();
// document.write("<h3>After deleting the last color:</h3><p>" + colors.join(", ") + "</p>");


// q 10
// let studentScores = [320, 230, 480, 120];

// document.write("<h3>Scores of Students:</h3><p>" + studentScores.join(", ") + "</p>");

// studentScores.sort(function(a, b) {
//   return a - b;
// });
// document.write("<h3>Ordered Scores of Students:</h3><p>" + studentScores.join(", ") + "</p>");





// q11
// let cities = ["karachi", "lahore", "islamabad", "quetta", "peshawar" ] ;

// let selectedCities = cities.slice(2, 4) ;
// document.write("<h3>Cities list:</h3><p>" + cities.join(", ") + "</p> ");
// document.write("<h3>Selected cities list:</h3><p>" + selectedCities.join(", ") + "</p>") ;



// q12
// let arr = ["This", "is", "my", "cat"];
// let myString = arr.join(" ");
// document.write("<h3>Array:</h3><p>" + arr.join(", ") + "</p> ");
// document.write("<h3>String:</h3><p>" + myString + "</p>");



// q13 
// let devices = ["keyboard", "mouse", "printer", "monitor"] ;

// document.write("<h3>Devices:</h3><p>" + devices.join(", ")  + "</p>");

// while (devices.length > 0) 
//      {
//     document.write("<h3>Out :</h3><p>" + devices.shift() + "</p> ");
// }


// q14

// let devices = ["keyboard", "mouse", "printer", "monitor"] ;
// document.write("<h3>Devices:</h3><p>" + devices.join(", " ) + "</p>");
// while (devices.length > 0) {
 //     document.write("<h3>Out:</h3><p>" + devices.pop() + "</p>");
// }


// q15
// let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.write("<select>");
// for (let i = 0; i < manufacturers.length; i++) {
//     document.write("<option>" + manufacturers[i] + "</option>");
// }
// document.write("</select>");


//  ARRAY and LOOPS 

// q1
// let multiArray = [
//   [],
//   [],
//   []
// ];
// 
// q2
// let matrix = [
//   [0, 1, 2, 3],
//   [1, 0, 1, 2],
//   [2, 1, 0, 1]
// ];


// q3

// for (let i = 1; i <= 10; i++) {
//   document.write(i + "<br>");
// }


// q4
// let tableNumber = +prompt("Enter a number to show its multiplication table:");
// let tableLength = +prompt("Enter the length of the multiplication table:");
// document.write("<h3>Multiplication table of " + tableNumber + "</h3>");
// document.write("<h3>Length " + tableLength + "</h3>");
// for (let i = 1; i <= tableLength; i++) {
//   document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }

// q5
// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (let i = 0; i < fruits.length; i++) {
//   document.write(fruits[i] + "<br>");
// }
// document.write("<br>");
// for (let i = 0; i < fruits.length; i++) {
//   document.write("Element at index " + i + " is " + fruits[i] + "<br>");
// }



// q6
// part a 
// document.write("<h3>Counting:</h3>");
// for (let i = 1; i <= 15; i++) {
//   document.write(i + ", ");
// }
// document.write("<br><br>");



// part b 
// document.write("<h3>Reverse counting:</h3>");
// for (let i = 10; i >= 1; i--) {
//   document.write(i + ", ");
// }
// document.write("<br><br>");




// part c 
//  EVEN 
//  document.write("<h3>Even:</h3>");
// for (let i = 0; i <= 20; i += 2) {
//   document.write(i + ", ");
// }
// document.write("<br><br>");


// part d 
//   odd 
//   document.write("<h3>Odd:</h3>");
// for (let i = 1; i <= 19; i += 2) {
//   document.write(i + ", ");
// }
// document.write("<br><br>");


// par e 
// document.write("<h3>Series:</h3>");
// for (let i = 1; i <= 10; i++) {
//   document.write((i * 2) + "k, ");
// }



// q7 
// let bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
// let found = false;

// for (let i = 0; i < bakeryItems.length; i++) {
//   if (userInput === bakeryItems[i]) {
//     alert(userInput + " is available at index " + i + " in our bakery");
//     found = true;
//     break;
//   }
// }

// if (!found) {
//   alert("We are sorry. " + userInput + " is not available in our bakery");
// }





// q8
// let A = [24, 53, 78, 91, 12];
// let largest = A[0];
// for (let i = 1; i < A.length; i++) {
//   if (A[i] > largest) {
//     largest = A[i];
//   }
// }
// document.write("Array items: " + A + "<br>");
// document.write("The largest number is " + largest);





// q9

// let A = [24, 53, 78, 91, 12];
// let smallest = A[0];
// for (let i = 1; i < A.length; i++) {
//   if (A[i] < smallest) {
//     smallest = A[i];
//   }
// }
// document.write("Array items: " + A + "<br>");
// document.write("The smallest number is " + smallest);



// q10 
// for (let i = 1; i <= 100; i++) {
//   if (i % 5 === 0) {
//     document.write(i + ", ");
//   }
// }






