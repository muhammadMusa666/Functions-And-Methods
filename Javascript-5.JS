// console.log("Hello World!");
// "abc".toUpperCase();
// [1, 2, 3].push(4)

// function myFunction() {
//     console.log("Welcome To The Company!");
//     console.log("We Work Using JS");
//     console.log("Welcome To The Company!");
//     console.log("We Work Using JS");
// }

// myFunction();
// myFunction();
// myFunction();
// myFunction();
// myFunction();
// myFunction();
// myFunction();
// myFunction();

// function myFunction(msg, n) {       // (Parameter --> Input)
//     console.log(msg * n);
// }

// myFunction("I Need A Job", 100);

// Function --> 2 Numbers, Sum
 
// function sum(x, y) {
//     s = x + y;
//     console.log(x); // <-- Will Work Because It Is Defined Here
//     return s;
// }

//  let val = sum(3, 4);
// // console.log(x); <-- Wont Work Because It Is Not Defined
// console.log

// Sum Function:
// function sum(a, b) {
//     return a + b;
// }

// const Asum = (a, b) => {
//     console.log(a + b);
// };

// // Multiplication Function
// function mul(a, b) {
//     return a * b;
// }

// let Amul = (a, b) => {
//     return a * b;
// }

// const printHello = () => {
//     console.log("Ni Hao");
// };

// function countvowels(str) {
//     let count = 0
//     for(const char of str) {
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//             count++;
//       }
//    }

//    return count; 
// } // (Code Copied Below)

// const countVow = (str) => {
//     function countvowels(str) {
//     let count = 0
//     for(const char of str) {
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//             count++;
//       }
//    }

//    return count;
// } 
// }


// function abc() {
//     console.log("hello");
// }

// function myFuc(abc) {
//     return abc;
// }

// let arr = ["Latvia", "Lithuania", "Lebanon", "Liberia"]

// arr.forEach((val, idx, arr) => {
//     console.log(val.toUpperCase(), idx, arr);
// });

// let num = [32, 64, 128];

// // num.calcSquare = (num) => {
// //     console.log(num * num);
// // };

// // num.forEach(calcSquare);

// let newArr = num.map((val) => {
//     return val * 2;
// });

// console.log(newArr)

// let calcSquare = (num) => {
//     console.log(num * num);
// };

// let arr = [4, 8, 12, 16, 1, 3, 5, 9];

// // let evenArr = arr.filter((val) => {
// //     // return val % 2 === 0;
// //     // return val % 2 !== 0;
// //     return val > 1;
// // });

// // console.log(evenArr);

// const output = arr.reduce((prev, curr) => {
//     // return prev > curr ? prev : curr;
//     return prev < curr ? prev : curr;
// });

// console.log(output);

// let marks = [96, 69, 84, 95, 75, 64, 92, 98]

// let Markarr = marks.filter((val) => {
//     return val > 90
// });

// console.log(Markarr);

let n = prompt(" Enter A Number : ");

let arr = [];

for ( let i=1; i<=n; i++ ) {
    arr[i - 1] = i; 
}

console.log(arr);

let sum = arr.reduce((prev, curr) => {
    return res + curr;
});

console.log(sum);


































































































