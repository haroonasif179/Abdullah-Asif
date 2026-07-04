// Chapter 12-13 example code

// Task 1: Character checks
let character = prompt("Enter a single character or letter:");
if (character.length === 1) {
    if (character >= "A" && character <= "Z") {
        document.write("<p>" + character + " is an uppercase letter.</p>");
    } else if (character >= "a" && character <= "z") {
        document.write("<p>" + character + " is a lowercase letter.</p>");
    } else if (character >= "0" && character <= "9") {
        document.write("<p>" + character + " is a digit.</p>");
    } else {
        document.write("<p>" + character + " is a special character.</p>");
    }
} else {
    document.write("<p>Please enter exactly one character.</p>");
}

document.write("<hr>");

// Task 2: Compare two integers
let int1 = parseInt(prompt("Enter first integer:"));
let int2 = parseInt(prompt("Enter second integer:"));
if (int1 > int2) {
    document.write("<p>" + int1 + " is larger than " + int2 + ".</p>");
} else if (int2 > int1) {
    document.write("<p>" + int2 + " is larger than " + int1 + ".</p>");
} else {
    document.write("<p>Both numbers are equal.</p>");
}

document.write("<hr>");

// Task 3: Check sign of number
let number = parseFloat(prompt("Enter any number:"));
if (number > 0) {
    document.write("<p>" + number + " is positive.</p>");
} else if (number < 0) {
    document.write("<p>" + number + " is negative.</p>");
} else {
    document.write("<p>The number is zero.</p>");
}

document.write("<hr>");

// Task 4: Vowel check
let letter = prompt("Enter a letter to check vowel or consonant:");
if (letter.length === 1) {
    let lower = letter.toLowerCase();
    if (lower === "a" || lower === "e" || lower === "i" || lower === "o" || lower === "u") {
        document.write("<p>" + letter + " is a vowel.</p>");
    } else {
        document.write("<p>" + letter + " is a consonant.</p>");
    }
} else {
    document.write("<p>Please enter only one letter.</p>");
}

document.write("<hr>");

// Task 5: Password check
let correctPassword = "abc123";
let userPassword = prompt("Enter your password:");
if (!userPassword) {
    document.write("<p>Please enter your password.</p>");
} else if (userPassword === correctPassword) {
    document.write("<p>Correct! The password you entered matches the original password.</p>");
} else {
    document.write("<p>Incorrect password.</p>");
}

document.write("<hr>");

// Task 6: Greeting based on hour
let hour = parseInt(prompt("Enter the current hour in 24-hour format (0-23):"));
if (hour >= 0 && hour <= 23) {
    if (hour < 12) {
        document.write("<p>Good morning!</p>");
    } else if (hour < 18) {
        document.write("<p>Good afternoon!</p>");
    } else {
        document.write("<p>Good evening!</p>");
    }
} else {
    document.write("<p>Please enter a valid hour between 0 and 23.</p>");
}

document.write("<hr>");

// Task 7: Time format to greeting
let time = prompt("Enter time in 24-hour format (e.g. 1900 for 7pm):");
if (time && time.length === 4) {
    let timeNum = parseInt(time);
    if (timeNum >= 0 && timeNum < 1200) {
        document.write("<p>Good morning!</p>");
    } else if (timeNum >= 1200 && timeNum < 1700) {
        document.write("<p>Good afternoon!</p>");
    } else if (timeNum >= 1700 && timeNum < 2100) {
        document.write("<p>Good evening!</p>");
    } else if (timeNum >= 2100 && timeNum <= 2359) {
        document.write("<p>Good night!</p>");
    } else {
        document.write("<p>Please enter a valid time between 0000 and 2359.</p>");
    }
} else {
    document.write("<p>Please enter time as a 4-digit number, like 1900.</p>");
}
