# Beginner-JavaScript-Loops-Demonstration
A beginner-friendly project demonstrating JavaScript loop types including for, while, do-while, for…in, and for…of with simple examples.
# JavaScript Loops – Basic Examples

This project contains simple JavaScript examples demonstrating different types of loops.  
Useful for beginners learning how loops work in JavaScript.

## 📁 Project Structure
├── index.html
└── loop.js


## 🔁 JavaScript Loops Covered

### 1. **for Loop**
Used to repeat code a specific number of times.
```js
let sum = 0;
for (let i = 1; i <= 5; i++){
    console.log("i =", i);
    sum = sum + i;
}
console.log("sum =", sum)

2. while Loop

Repeats as long as a condition is true.

let i = 1;
while (i <= 7) {
    console.log("i =", i);
    i++;
}

3. do...while Loop

Executes at least once before checking the condition.

let j = 0;
do {
    console.log("j =", j);
    j++;
} while (j <= 5);

4. for...in Loop

Used to loop through object keys.

let student = {name : "ajay", age : 23, isPass : true};
for (const key in student) {
    console.log(key, "=", student[key]);
}

5. for...of Loop

Used to loop through iterable items like arrays.

let color = ["red", "black", "blue", "pink"];
for (const colors of color) {
    console.log(colors);
}

▶️ How to Run

Download or clone the repository

Open index.html in a browser

Open the browser console (F12 → Console) to view loop outputs

📚 Purpose

Practice basic JavaScript looping techniques

Help beginners understand how different loops work

👤 Author

Ajay Gaikwad
