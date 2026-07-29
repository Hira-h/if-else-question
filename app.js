// ======================
// Q1
// ======================
var num = 9;

if (num % 3 === 0) {
    console.log("Number is divisible by 3");
} else {
    console.log("Number is not divisible by 3");
}

// ======================
// Q2
// ======================
num = 8;

if (num % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}

// ======================
// Q3
// ======================
let age = 20;

if (age > 18) {
    console.log("Old enough");
} else {
    console.log("Too young");
}

// ======================
// Q4
// ======================
var myName = "Hira";
var userName = "Hira";

if (userName === myName) {
    console.log("Welcome Hira!");
}

// ======================
// Q5
// ======================
num = 10;

switch (num % 3) {
    case 0:
        console.log("Number is divisible by 3");
        break;
    default:
        console.log("Number is not divisible by 3");
}

// ======================
// Q6
// ======================
var ch = "A";

if (!isNaN(ch)) {
    console.log("Number");
} else {
    let code = ch.charCodeAt(0);

    if (code >= 65 && code <= 90) {
        console.log("Uppercase Letter");
    } else if (code >= 97 && code <= 122) {
        console.log("Lowercase Letter");
    } else {
        console.log("Special Character");
    }
}

// ======================
// Q7 Calculator
// ======================
var num1 = 20;
var num2 = 10;
var operator = "+";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    case "%":
        console.log(num1 % num2);
        break;
    default:
        console.log("Invalid Operator");
}

// ======================
// Q8
// ======================
var time = 1900;

if (time >= 0 && time < 1200) {
    console.log("Good Morning");
} else if (time < 1700) {
    console.log("Good Afternoon");
} else if (time < 2100) {
    console.log("Good Evening");
} else {
    console.log("Good Night");
}

// ======================
// Q9
// ======================
var year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not Leap Year");
}

// ======================
// Q10
// ======================
var correctPassword = "admin123";
var password = "admin123";

if (password === "") {
    console.log("Please enter your password");
} else if (password === correctPassword) {
    console.log("Correct! The password you entered matches the original password");
} else {
    console.log("Incorrect password");
}

// ======================
// Q11
// ======================
let firstName = "Ali";

if (firstName === "Fahad") {
    console.log("Hello Fahad!");
} else {
    console.log("You are not Fahad");
}

// ======================
// Q12
// ======================
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

console.log(greeting);

// ======================
// Q13
// ======================
var a = 20;
var b = 15;

if (a > b) {
    console.log(a + " is larger");
} else if (b > a) {
    console.log(b + " is larger");
} else {
    console.log("Both are equal");
}

// ======================
// Q14
// ======================
num = -5;

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// ======================
// Q15
// ======================
hour = 12;

if (hour >= 6 && hour <= 9) {
    console.log("Breakfast is served.");
} else if (hour >= 11 && hour <= 13) {
    console.log("Time for lunch.");
} else if (hour >= 17 && hour <= 20) {
    console.log("It's dinner time.");
} else {
    console.log("Sorry, you'll have to wait, or go get a snack.");
}

// ======================
// Q16
// ======================
var value = true;

console.log(typeof value);

// ======================
// Q17
// ======================
ch = "e";

if ("aeiouAEIOU".includes(ch)) {
    console.log(true);
} else {
    console.log(false);
}

// ======================
// Q18
// ======================
console.log(10 != 8);

// ======================
// Q19
// ======================
var month = 8;

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid Month");
}

// ======================
// Q20
// ======================
age = 20;

var voteable = age < 18 ? "Too young" : "Old enough";

console.log(voteable);