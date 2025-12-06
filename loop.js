
// javaScript Loops


// for loop

let sum = 0;
for (let i = 1; i <= 5; i++){
    console.log("i =", i);
    sum = sum + i;
}
console.log("sum =", sum)

// while loop

let i = 1;
while (i <= 7) {
    console.log("i =", i);
    i++;
     
}

// do...while loop
let j = 0;
do {
    console.log("j =", j);
    j++;
} while (j <= 5);


// for...in loop
let student = {name : "ajay", age : 23, isPass : true};
for (const key in student) {
    console.log(key,"is =",student[key]);
    
}

// for...of loop
let color = ["red", "black","blue","pink"];
for (const colors of color) {
    console.log(colors);
}