// 1.for loop
// for loop ka use jab hume pata hota hai ki loop kitni baar chalana hai.
//Syntax for(initialization; condition; increment){
   // code
//}

// for(let i = 1; i <= 5; i++){
//     console.log(i);
// }



// 2.while loop
//while loop tab use karte hai jab condition true hoti hai tab tak loop chalta hai.
// syntax
// while(condition){
   // code
//}

// let i = 1;

// while(i <= 5){
//     console.log(i);
//     i++;
// }



//3. do while loop
//do while me code pehle ek baar execute hota hai phir condition check hoti hai.
// syntax
// do{

// }
// while(condition)

// let i = 1;

// do{
//     console.log(i);
//     i++;
// }
// while(i <= 5);



//4.for of loop
// for of ka use array ke values ko directly access karne ke liye hota hai.
// let arr = [10,20,30];

// for(let value of arr){
//     console.log(value);
// }




//5.for in loop
//for in ka use array/object ki keys ya index nikalne ke liye hota hai.

// let arr = [10,20,30];

// for(let index in arr){
//     console.log(index);
// }



//6.forEach loop
//forEach array ke har element par function run karta hai.

//let arr = [10,20,30];

// arr.forEach((value)=>{
//     console.log(value);
// })






// Questions
//Question 1: Table print - Function
//function table(num){

//     for(let i = 1; i <= 10; i++){

//         console.log(num * i);

//     }

// }

// table(5);






//Question 2: Array Sum

// let arr = [1, 2, 3, 4, 5, 6];

// let sum = 0;

// for(let i = 0; i < arr.length; i++){

//     sum = sum + arr[i];

// }

// console.log(sum);



//Question 3: Array Average Sum + Avg
//Average = Sum / Total Number

// let arr = [10,20,30,40];

// let sum = 0;


// for(let i = 0; i < arr.length; i++){

//     sum = sum + arr[i];

// }


// let avg = sum / arr.length;


// console.log("Sum =",sum);

// console.log("Average =",avg);