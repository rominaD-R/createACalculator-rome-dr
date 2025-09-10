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

let input = require('readline-sync');

console.log("Welcome to the calculator game!");
console.log(`Choose what you want to do with the calculator: 
    \t1. Absolute Value
    \t2. Power/Exponent
    \t3. Square Root
    \t4. Min/Max Finder
    \t5. Random Number Generator
    \t6. Custom Rounding \n`)

let mathFunction = input.question('Enter number or name of operation: ');
console.log("\n");

if (mathFunction == '1' || mathFunction.toLowerCase() == 'absolute value') {
    let inputNumber = input.questionFloat("What number do you want the absolute value of?  ");
    console.log(`The absolute value of ${inputNumber} is ${Math.abs(inputNumber)}`);
} else if (mathFunction == '2' || mathFunction.toLowerCase() == 'power' || mathFunction.toLowerCase() == 'exponent') {
    let base = input.questionInt("What's the base number?: ");
    let exponent = input.questionInt("What's the exponent?: ");
    console.log(`Your answer is:  ${Math.pow(base, exponent)}`);
} else if (mathFunction == '3' || mathFunction.toLowerCase() == 'square root') {
    let inputNumber = input.questionFloat("What number do you want the square root of?  ");
    console.log(`The square root of ${inputNumber} is ${Math.sqrt(inputNumber)}`);
} else if (mathFunction == '4' || mathFunction.toLowerCase() == 'min/max finder') {
    // console.log("help");
    let setLength = input.questionInt("How many numbers do you want to enter?:  ");
    let set = Array(setLength);
    for (let i = 0; i < setLength; i++) {
        let number = input.questionFloat("Enter a number:  ");
        set.push(number);
    }
    console.log(`\nYour set of numbers:  ${set}`);
    let sortedArray = set.sort((a, b) => a - b);
    console.log('\n');
    console.log("Minimum number is:  " + sortedArray[0]);
    console.log("Maximum number is:  " + sortedArray[setLength-1]);
} else if (mathFunction == '5' || mathFunction.toLowerCase() == 'random number generator') {
    console.log("Define the range");
    let lowerNumber = input.questionInt("Enter lowest number of range:  ");
    let highNumber = input.questionInt("Enter highest number of range:  ");
    console.log(`Generated number:  ${Math.round((Math.random()*(highNumber-lowerNumber)) + lowerNumber)}`);
} else if (mathFunction == '6' || mathFunction.toLowerCase() == 'custom rounding') {
    let inputNumber = input.questionFloat("Enter a number you want to round:  ");
    let decimalPlaces = input.questionInt("How many decimal places you want it rounded to?: ");
    let roundingNum = 10**decimalPlaces
    console.log(`${inputNumber} rounded to ${decimalPlaces} decimal places is:  ${parseFloat(Math.round(inputNumber * roundingNum) / roundingNum)}`);
} else {
    console.log("Not a valid option. Try again! \n");
}

// let base = input.questionInt("What's the base number?: ");
// let exponent = input.questionInt("What's the exponent?: ");

// console.log(`Your answer is:  ${Math.pow(base, exponent)}`);
