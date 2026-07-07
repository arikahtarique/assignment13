// Function without parameter
function greet() {
    document.write("<h3>1. Function Without Parameter</h3>");
    document.write("Welcome to JavaScript Functions!<br><br>");
}
greet();

// Function with parameters
function add(a, b) {
    document.write("<h3>2. Function With Parameters</h3>");
    document.write("Sum = " + (a + b) + "<br><br>");
}
add(10, 20);

// Function with return value
function multiply(a, b) {
    return a * b;
}
document.write("<h3>3. Function Returning Value</h3>");
document.write("Multiplication = " + multiply(5, 6) + "<br><br>");

// Calculator
function calculator(num1, num2, operator) {
    if (operator == "+") {
        return num1 + num2;
    }
    else if (operator == "-") {
        return num1 - num2;
    }
    else if (operator == "*") {
        return num1 * num2;
    }
    else if (operator == "/") {
        return num1 / num2;
    }
    else {
        return "Invalid Operator";
    }
}
document.write("<h3>4. Calculator</h3>");
document.write(calculator(20, 5, "+") + "<br>");
document.write(calculator(20, 5, "-") + "<br>");
document.write(calculator(20, 5, "*") + "<br>");
document.write(calculator(20, 5, "/") + "<br><br>");

// Square
function square(num) {
    return num * num;
}
document.write("<h3>5. Square</h3>");
document.write(square(8) + "<br><br>");

// Factorial
function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}
document.write("<h3>6. Factorial</h3>");
document.write(factorial(5) + "<br><br>");

// Counting
function counting(start, end) {
    document.write("<h3>7. Counting</h3>");
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
counting(1, 10);

// Rectangle Area
function rectangleArea(length, width) {
    return length * width;
}
document.write("<h3>8. Rectangle Area</h3>");
document.write(rectangleArea(10, 5) + "<br><br>");

// Palindrome Checker
function palindrome(word) {
    var reverse = word.split("").reverse().join("");
    if (word == reverse) {
        return "Palindrome";
    } else {
        return "Not Palindrome";
    }
}

document.write("<h3>9. Palindrome Checker</h3>");
document.write(palindrome("madam") + "<br>");
document.write(palindrome("hello") + "<br><br>");

// Longest Word
function longestWord(str) {
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
      if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
document.write("<h3>11. Longest Word</h3>");
document.write(longestWord("Web Development Using JavaScript") + "<br><br>");

// Count Letter
function countLetter(str, letter) {
 var count = 0;
 for (var i = 0; i < str.length; i++) {
        if (str[i] == letter) {
            count++;
        }
    }
    return count;
}
document.write("<h3>12. Count Letter</h3>");
document.write(countLetter("JavaScript", "a") + "<br><br>");

// Circumference
function circumference(radius) {
    return 2 * Math.PI * radius;
}
document.write("<h3>13. Circumference</h3>");
document.write(circumference(7).toFixed(2) + "<br><br>");

// Circle Area
function circleArea(radius) {
    return Math.PI * radius * radius;
}
document.write("<h3>14. Circle Area</h3>");
document.write(circleArea(7).toFixed(2) + "<br><br>");

// Nested Function
function outer() {
    function inner() {
        return "This is Inner Function";
    }
    return inner();
}
document.write("<h3>15. Nested Function</h3>");
document.write(outer() + "<br>");