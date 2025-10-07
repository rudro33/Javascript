var number = 153;
var temp = number;
var sum = 0;

while (temp > 0) {
    var digit = temp % 10;
    sum += digit * digit * digit;
    temp = Math.floor(temp / 10);
}

if (sum == number) {
    console.log("Armstrong");
} else {
    console.log("Not Armstrong");
}
