// Chapter 6 example code

// Task 1: Variable operations and output
let x = 10;
document.write("<h2>Task 1: Variable Operations</h2>");
document.write("<p>Initial value: " + x + "</p>");
document.write("<p>After increment: " + ++x + "</p>");
document.write("<p>After adding 7: " + (x += 7) + "</p>");
document.write("<p>After decrement: " + --x + "</p>");
document.write("<p>Remainder when divided by 3: " + (x % 3) + "</p>");

document.write("<hr>");

// Task 2: Multiplication table of 5
let tableNumber = 5;
document.write("<h2>Task 2: Table of " + tableNumber + "</h2>");
for (let i = 1; i <= 10; i++) {
    document.write("<p>" + tableNumber + " x " + i + " = " + (tableNumber * i) + "</p>");
}

document.write("<hr>");

// Task 3: Subject marks and percentage
let subject1 = "Math";
let subject2 = "English";
let subject3 = "Science";
let marks1 = 78;
let marks2 = 64;
let marks3 = 85;
let totalMarks = 300;
let obtainedMarks = marks1 + marks2 + marks3;
let percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h2>Task 3: Marks Sheet</h2>");
document.write("<p>" + subject1 + " marks: " + marks1 + "</p>");
document.write("<p>" + subject2 + " marks: " + marks2 + "</p>");
document.write("<p>" + subject3 + " marks: " + marks3 + "</p>");
document.write("<p>Total marks: " + totalMarks + "</p>");
document.write("<p>Obtained marks: " + obtainedMarks + "</p>");
document.write("<p>Percentage: " + percentage.toFixed(2) + "%</p>");

document.write("<hr>");

// Task 4: Currency converter
let usd = 10;
let sar = 25;
let pkr = (usd * 104.80) + (sar * 28);
document.write("<h2>Task 4: Currency Converter</h2>");
document.write("<p>USD to PKR: " + (usd * 104.80) + "</p>");
document.write("<p>SAR to PKR: " + (sar * 28) + "</p>");
document.write("<p>Total in PKR: " + pkr + "</p>");

document.write("<hr>");

// Task 5: Shopping cart checkout example
let item1Name = "Shirt";
let item1Price = 650;
let item1Quantity = 3;
let item2Name = "Shoes";
let item2Price = 1200;
let item2Quantity = 2;
let shippingCharges = 200;
let item1Cost = item1Price * item1Quantity;
let item2Cost = item2Price * item2Quantity;
let cartTotal = item1Cost + item2Cost + shippingCharges;

document.write("<h2>Task 5: Shopping Cart Checkout</h2>");
document.write("<p>Item 1: " + item1Name + "</p>");
document.write("<p>Price: " + item1Price + " PKR, Quantity: " + item1Quantity + "</p>");
document.write("<p>Item 1 cost: " + item1Cost + " PKR</p>");
document.write("<p>Item 2: " + item2Name + "</p>");
document.write("<p>Price: " + item2Price + " PKR, Quantity: " + item2Quantity + "</p>");
document.write("<p>Item 2 cost: " + item2Cost + " PKR</p>");
document.write("<p>Shipping charges: " + shippingCharges + " PKR</p>");
document.write("<p><strong>Total cost: " + cartTotal + " PKR</strong></p>");

document.write("<hr>");

// Task 6: Temperature converter
let cel = 25;
let fahr = 70;
let fahrFromCel = (cel * 9 / 5) + 32;
let celFromFahr = (fahr - 32) * 5 / 9;

document.write("<h2>Task 6: Temperature Converter</h2>");
document.write("<p>" + cel + "°C is " + fahrFromCel + "°F</p>");
document.write("<p>" + fahr + "°F is " + celFromFahr.toFixed(2) + "°C</p>");

document.write("<hr>");

// Task 7: Lifetime supply calculator
let favoriteSnack = "Chocolate chip cookies";
let currentAge = 18;
let maxAge = 65;
let amountPerDay = 3;
let yearsRemaining = maxAge - currentAge;
let totalNeeded = yearsRemaining * 365 * amountPerDay;

document.write("<h2>Task 7: Lifetime Supply Calculator</h2>");
document.write("<p>Favorite snack: " + favoriteSnack + "</p>");
document.write("<p>Current age: " + currentAge + "</p>");
document.write("<p>Estimated maximum age: " + maxAge + "</p>");
document.write("<p>Amount per day: " + amountPerDay + "</p>");
document.write("<p>You will need " + totalNeeded + " " + favoriteSnack + " to last you until the age of " + maxAge + "</p>");

document.write("<hr>");

// Chapter 7 example code

document.write("<h2>Chapter 7: Arrays and Loops</h2>");

let students = ["Ali", "Sara", "Ahmed"];
let scores = [85, 78, 92];

document.write("<p>Student names: " + students.join(", ") + "</p>");
document.write("<p>Scores: " + scores.join(", ") + "</p>");

document.write("<p>Score of " + students[0] + " is " + scores[0] + ".</p>");
document.write("<p>Score of " + students[1] + " is " + scores[1] + ".</p>");
document.write("<p>Score of " + students[2] + " is " + scores[2] + ".</p>");

document.write("<hr>");

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("<p>Cities list: " + cities.join(", ") + "</p>");
let selectedCities = cities.slice(1, 4);
document.write("<p>Selected cities: " + selectedCities.join(", ") + "</p>");

document.write("<hr>");

let colorNames = ["Red", "Green", "Blue"];
document.write("<p>Colors: " + colorNames.join(", ") + "</p>");
colorNames.unshift("Yellow");
colorNames.push("Purple");
document.write("<p>After adding Yellow and Purple: " + colorNames.join(", ") + "</p>");
colorNames.shift();
colorNames.pop();
document.write("<p>After removing first and last: " + colorNames.join(", ") + "</p>");

document.write("<hr>");

let scoreList = [320, 230, 480, 120];
document.write("<p>Scores of students: " + scoreList.join(", ") + "</p>");
let sortedScores = scoreList.slice().sort(function(a, b) { return a - b; });
document.write("<p>Ordered scores of students: " + sortedScores.join(", ") + "</p>");

document.write("<hr>");

// Chapter 8 example code

document.write("<h2>Chapter 8: Functions</h2>");

function greet(name) {
    return "Hello, " + name + "!";
}

document.write("<p>" + greet("Aisha") + "</p>");

document.write("<p>5 + 3 = " + function add(a, b) { return a + b; }(5, 3) + "</p>");

document.write("<p>Square of 4 is " + (function square(n) { return n * n; })(4) + "</p>");

document.write("<p>Factorial of 5 is " + (function factorial(n) { let result = 1; for (let i = 1; i <= n; i++) { result *= i; } return result; })(5) + "</p>");

document.write("<p>Counting from 1 to 10:<br>");
for (let i = 1; i <= 10; i++) {
    document.write(i + " ");
}
document.write("</p>");

document.write("<hr>");

// Chapter 9 example code

document.write("<h2>Chapter 9: String Methods and Date</h2>");
let university = "University of Karachi";
document.write("<p>" + university + "</p>");
document.write("<p>Characters of the string:<br>" + university.split("").join("<br>") + "</p>");

document.write("<p>Index of 'Script' in 'JavaScript': " + "JavaScript".indexOf("Script") + "</p>");

document.write("<p>Last character of 'Pakistani' is: " + "Pakistani".charAt("Pakistani".length - 1) + "</p>");

document.write("<p>Replace 'Hyder' with 'Islam' in 'Hyderabad': " + "Hyderabad".replace("Hyder", "Islam") + "</p>");

document.write("<p>Convert 'javascript' to uppercase: " + "javascript".toUpperCase() + "</p>");

document.write("<p>Convert 'PHP' to lowercase: " + "PHP".toLowerCase() + "</p>");

document.write("<p>Number of occurrences of 'the' in sentence: " + ("The quick brown fox jumps over the lazy dog".toLowerCase().split("the").length - 1) + "</p>");

document.write("<p>Round 3.45214: " + Math.round(3.45214) + ", floor: " + Math.floor(3.45214) + ", ceil: " + Math.ceil(3.45214) + "</p>");

document.write("<p>Random dice value: " + (Math.floor(Math.random() * 6) + 1) + "</p>");

document.write("<p>Random coin toss: " + (Math.random() < 0.5 ? "Heads" : "Tails") + "</p>");

document.write("<p>Current date and time: " + new Date() + "</p>");
