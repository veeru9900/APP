// const student = {
//     fullName : "Veeresh",
//     age : 43,
//     course : "CS",
//     isPass: true,
// };

// console.log(student["fullName"])

// let a = 9;
// let b = 6;

// console.log("a + b =",a + b);
// console.log("a - b =",a - b);
// console.log("a * b =",a * b);
// console.log("a % b =",a % b);
// console.log("a / b =",a / b);
// console.log("a ** b =",a ** b);

// a = a + 1;
// console.log("a = ",a);

// console.log("a")

// console.log("a++ =",++a);
// console.log("a =",a)

// let a = 5;
// let b = 4;

// a %=  4;
// console.log("5 > 8",a > b );


// console.log("cond1 || cond2 =",a < b || a === 8);


// let age = 25;

// if (age >= 18){
//     console.log("vote")
// }
// else{
//     console.log("cant vote")
// }

// let num = 20;

// if (num % 2 ===0){
//     console.log(num,"Even")
// }

// else{
//     console.log
// }

// let mode = "dark";
// let color;

// if (mode === "dark") {
//     color = "balck";
// } else if(mode === "blue") {
//     colour = "blue";
// } else if(mode === "pink") {
//     color = "pink";
// } else {
//     colour = "white";
// }

// console.log(color);
 

// let num =prompt ("Enter a number:");

// if (num % 5  === 0) {
//     console.log(num,"multiple");
// } else{
//     console.log(num,"not a multiple");
// }

// let marks = 80;
// let Grade;

// if (marks >= 90 && marks <=100){
//     console.log("Grade A")
// }
// else if (marks >= 70 && marks <= 89){
//     console.log("Grade B")
// }
// else if (marks >= 60 && marks <= 69){
//     console.log("Grade C")
// }
// else if (marks >= 50 && marks <= 59){
//     console.log("Grade D")
// }
// else if (marks >= 0 && marks <= 49){
//     console.log("Grade E")
// }

// for (let count = 1; count <= 5; count++){
//     console.log("Apna college");
// }
 
// let sum =0;
// for (let i =1; i <= 5; i++){
//     sum = sum + i;
// }

// console.log("sum =", sum);
// console.log("loop has ended");

// let i = 1;
// while (i <= 5){
// console.log("i= ",i);
//   i++;
// }
// let str = "Javascript"

// let size =0;
// for (let val of str) {
//     console.log("val =" ,val );
//     size++;
// }
// console.log("string size =", size); 

// let student = {
//     name : "veeresh",
//     age  :  12,
//     cgpa :  8.5, 
//     ispass : true, 
// }

// for(let key in student){
//     console.log("key =",key);
// }

// for(let i = 0; i <= 100; i++){
//     if(i % 2 !== 0){
//         console.log("i =",i)
//     }
// }


// let gameNum = 25;

// let userNum =prompt("Guess the game number: ");

// while(userNum != gameNum) {
//     userNum = prompt("You entered wrong number. Guess again :");
// }

// console.log("Congratulations, You entered the right number")
// ;

let fullName = prompt("enter your fullname without spaces");

let username ="@"+ fullName + fullName.length ;
console.log(username)