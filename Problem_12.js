var num1 = 10;
var num2 = 5;
var operator = '+';
var result;

if (operator == '+') {
    result = num1 + num2;
} else if (operator == '-') {
    result = num1 - num2;
} else if (operator == '*') {
    result = num1 * num2;
} else if (operator == '/') {
    result = num1 / num2;
} else {
    console.log("Invalid operator");
}

console.log(result);
