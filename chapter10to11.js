// Chapter 10-11 example code

// Task 1: User input and alerts
let city = prompt("Enter your city:");
document.write("<h2>Chapter 10-11: User Input and Alerts</h2>");
document.write("<p>Welcome to " + city + "!</p>");

let gender = prompt("Enter your gender (male/female):");
if (gender.toLowerCase() === "male") {
    document.write("<p>Good Morning Sir.</p>");
} else if (gender.toLowerCase() === "female") {
    document.write("<p>Good Morning Ma'am.</p>");
} else {
    document.write("<p>Good Morning.</p>");
}

document.write("<hr>");

// Task 2: Traffic signal
let signalColor = prompt("Enter traffic signal color (red/yellow/green):");
if (signalColor.toLowerCase() === "red") {
    document.write("<p>Must stop.</p>");
} else if (signalColor.toLowerCase() === "yellow") {
    document.write("<p>Ready to move.</p>");
} else if (signalColor.toLowerCase() === "green") {
    document.write("<p>Move now.</p>");
} else {
    document.write("<p>Please enter a valid color.</p>");
}

document.write("<hr>");

// Task 3: Fuel check
let remainingFuel = parseFloat(prompt("Enter remaining fuel in liters:"));
if (remainingFuel < 0.25) {
    document.write("<p>Please refill the fuel in your car.</p>");
} else {
    document.write("<p>Your fuel is sufficient.</p>");
}

document.write("<hr>");

// Task 4: Conditional tests
let a = 4;
if (++a === 5) {
    document.write("<p>Given condition for variable a is true.</p>");
}

document.write("<p>Result of 2 + 2 === 4 is " + (2 + 2 === 4) + "</p>");
document.write("<p>Result of 1 + 1 < 2 is " + (1 + 1 < 2) + "</p>");

document.write("<hr>");

// Task 5: Grading system
let obtainedMarks = parseInt(prompt("Enter obtained marks out of 300:"));
let totalMarks = 300;
let grade;
let remarks;
let percentage = (obtainedMarks / totalMarks) * 100;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}
document.write("<h2>Marks Sheet</h2>");
document.write("<p>Total marks: " + totalMarks + "</p>");
document.write("<p>Marks obtained: " + obtainedMarks + "</p>");
document.write("<p>Percentage: " + percentage.toFixed(2) + "%</p>");
document.write("<p>Grade: " + grade + "</p>");
document.write("<p>Remarks: " + remarks + "</p>");

document.write("<hr>");

// Task 6: Guess game
let secretNumber = 7;
let userGuess = parseInt(prompt("Guess the secret number (1-10):"));
if (userGuess === secretNumber) {
    document.write("<p>Bingo! Correct answer.</p>");
} else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
    document.write("<p>Close enough to the correct answer.</p>");
} else {
    document.write("<p>Try again!</p>");
}

document.write("<hr>");

// Task 7: Divisibility check
let checkNumber = parseInt(prompt("Enter a number to check divisibility by 3:"));
if (checkNumber % 3 === 0) {
    document.write("<p>" + checkNumber + " is divisible by 3.</p>");
} else {
    document.write("<p>" + checkNumber + " is not divisible by 3.</p>");
}

document.write("<hr>");

// Task 8: Even or odd
let evenOddNumber = parseInt(prompt("Enter a number to check even or odd:"));
if (evenOddNumber % 2 === 0) {
    document.write("<p>" + evenOddNumber + " is even.</p>");
} else {
    document.write("<p>" + evenOddNumber + " is odd.</p>");
}

document.write("<hr>");

// Task 9: Temperature messages
let temperature = parseInt(prompt("Enter temperature in Celsius:"));
if (temperature > 40) {
    document.write("<p>It is too hot outside.</p>");
} else if (temperature > 30) {
    document.write("<p>The weather today is normal.</p>");
} else if (temperature > 20) {
    document.write("<p>Today’s weather is cool.</p>");
} else if (temperature > 10) {
    document.write("<p>OMG! Today’s weather is so cool.</p>");
} else {
    document.write("<p>Weather is cold.</p>");
}

document.write("<hr>");

// Task 10: Simple calculator
let value1 = parseFloat(prompt("Enter first number for calculator:"));
let operator = prompt("Enter operator (+, -, *, /, %):");
let value2 = parseFloat(prompt("Enter second number for calculator:"));
let calcResult;
switch (operator) {
    case "+":
        calcResult = value1 + value2;
        break;
    case "-":
        calcResult = value1 - value2;
        break;
    case "*":
        calcResult = value1 * value2;
        break;
    case "/":
        calcResult = value1 / value2;
        break;
    case "%":
        calcResult = value1 % value2;
        break;
    default:
        calcResult = "Invalid operator";
}
document.write("<h2>Simple Calculator</h2>");
document.write("<p>" + value1 + " " + operator + " " + value2 + " = " + calcResult + "</p>");
