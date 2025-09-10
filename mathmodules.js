// Scenario: You are building a calculator for an online math game. The calculator must include functionality to perform the following:
//      ● Absolute Value Calculation: Given any number, return its absolute value.
//      ● Power Calculation: Calculate and return the value of a base raised to a specific power.
//      ● Square Root Finder: Calculate the square root of a number.
//      ● Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values.
//      ● Random Number Generator: Generate a random integer within a specified range.
//      ● Custom Rounding: Round a number to a specified number of decimal places.

// Step-by-Step Tasks:
// 1. Write a function for each operation listed above using the Math module.
// 2. Test each function with sample inputs to ensure it works as intended.
// 3. Combine the individual functions into a single "calculator" program
// where the user can select an operation and input the required values.
// 4. Test the calculator by performing the following:
//      ● Find the absolute value of -45.67.
//      ● Raise 5 to the power of 3.
//      ● Calculate the square root of 144.
//      ● Determine the largest and smallest values from [3, 78, -12, 0.5, 27].
//      ● Generate a random number between 1 and 50.
//      ● Round 23.67891 to 2 decimal places.

function absoluteValue(n) {
    console.log(`The absolute value of ${n} is:  ${Math.abs(n)}`);
};

function powerCalc(base, exponent) {
    console.log(`${base} to the power of ${exponent} is:  ${Math.pow(base, exponent)}`);
};

function squareRootCalc(n) {
    console.log(`The square root of ${n} is:  ${Math.sqrt(n)}`);
};

function minMax(set) {
    let sortedArray = set.sort((a, b) => a - b);
    let minNum = sortedArray[0];
    let maxNum = sortedArray.pop()
    console.log(`Entered array is ${set}`);
    console.log(`The min number is ${minNum} and the max number is ${maxNum}`);
}

function rangedRandomNumber(min, max) {
    let generatedNumber = Math.round((Math.random()*(max-min)) + min);
    console.log(`Generated number from ${min} to ${max} is:  ${generatedNumber}`);
}

function roundNumber(num, decimalPlaces) {
    let roundingNum = 10**decimalPlaces
    console.log(`${num} rounded to ${decimalPlaces} decimal places is:  ${Math.round(num * roundingNum) / roundingNum}`);
}

console.log('\n');
absoluteValue(-45.57);
console.log('\n');
powerCalc(5, 3);
console.log('\n');
squareRootCalc(144);
console.log('\n');
minMax([3, 78, -12, 0.5, 27]);
console.log('\n');
rangedRandomNumber(1, 50);
console.log('\n');
roundNumber(23.67891, 2);
console.log('\n');
