// Chapter 5 complete example

// 1. Add two numbers and display the result
let firstNumber = parseInt(prompt("Enter first number:"));
let secondNumber = parseInt(prompt("Enter second number:"));
let sum = firstNumber + secondNumber;
document.write("<h2>1. Addition</h2>");
document.write("<p>The sum of " + firstNumber + " and " + secondNumber + " is: " + sum + "</p>");

// 2. Subtraction, multiplication, modulus
let subtraction = firstNumber - secondNumber;
let multiplication = firstNumber * secondNumber;
let modulus = firstNumber % secondNumber;
document.write("<h2>2. Other Math Operations</h2>");
document.write("<p>Subtraction: " + firstNumber + " - " + secondNumber + " = " + subtraction + "</p>");
document.write("<p>Multiplication: " + firstNumber + " x " + secondNumber + " = " + multiplication + "</p>");
document.write("<p>Modulus: " + firstNumber + " % " + secondNumber + " = " + modulus + "</p>");

// 3. Variable declaration and math expression steps
let variable;
document.write("<h2>3. Variable Expression Steps</h2>");
document.write("<p>Value after variable declaration is: " + variable + "</p>");
variable = 5;
document.write("<p>Initial value: " + variable + "</p>");
variable++;
document.write("<p>Value after increment is: " + variable + "</p>");
variable = variable + 7;
document.write("<p>Value after adding 7 is: " + variable + "</p>");
variable = variable - 3;
document.write("<p>Value after subtracting 3 is: " + variable + "</p>");
variable = variable / 3;
document.write("<p>Value after dividing by 3 is: " + variable + "</p>");
variable = variable % 3;
document.write("<p>Value after modulus by 3 is: " + variable + "</p>");

// 4. Movie ticket cost calculation
let ticketPrice = 600;
let ticketQuantity = 5;
let totalTicketCost = ticketPrice * ticketQuantity;
document.write("<h2>4. Movie Ticket Cost</h2>");
document.write("<p>Cost of one movie ticket is: " + ticketPrice + " PKR</p>");
document.write("<p>Number of tickets: " + ticketQuantity + "</p>");
document.write("<p>Total cost to buy " + ticketQuantity + " tickets is: " + totalTicketCost + " PKR</p>");

// 5. Table of 4
let tableNumber = 4;
document.write("<h2>5. Table of 4</h2>");
for (let i = 1; i <= 10; i++) {
    document.write("<p>" + tableNumber + " x " + i + " = " + (tableNumber * i) + "</p>");
}

// 6. Temperature converter
let celsius = 25;
let fahrenheitFromCelsius = (celsius * 9 / 5) + 32;
document.write("<h2>6. Temperature Converter</h2>");
document.write("<p>" + celsius + "°C is " + fahrenheitFromCelsius + "°F</p>");
let fahrenheit = 70;
let celsiusFromFahrenheit = (fahrenheit - 32) * 5 / 9;
document.write("<p>" + fahrenheit + "°F is " + celsiusFromFahrenheit + "°C</p>");

// 7. Shopping cart checkout example
let item1Name = "T-shirt";
let item1Price = 650;
let item1Quantity = 3;
let item2Name = "Jeans";
let item2Price = 1200;
let item2Quantity = 2;
let shippingCharges = 200;
let item1Total = item1Price * item1Quantity;
let item2Total = item2Price * item2Quantity;
let cartTotal = item1Total + item2Total + shippingCharges;
document.write("<h2>7. Shopping Cart Checkout</h2>");
document.write("<p>Item 1: " + item1Name + "</p>");
document.write("<p>Price: " + item1Price + " PKR, Quantity: " + item1Quantity + "</p>");
document.write("<p>Item 1 cost: " + item1Total + " PKR</p>");
document.write("<p>Item 2: " + item2Name + "</p>");
document.write("<p>Price: " + item2Price + " PKR, Quantity: " + item2Quantity + "</p>");
document.write("<p>Item 2 cost: " + item2Total + " PKR</p>");
document.write("<p>Shipping charges: " + shippingCharges + " PKR</p>");
document.write("<p><strong>Total cost: " + cartTotal + " PKR</strong></p>");
