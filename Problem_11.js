var number = 21;

if (number % 3 == 0 && number % 7 == 0) {
    console.log("Multiple of both 3 and 7");
} else if (number % 3 == 0) {
    console.log("Multiple of 3");
} else if (number % 7 == 0) {
    console.log("Multiple of 7");
} else {
    console.log("Not a multiple of 3 or 7");
}
