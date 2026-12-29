// 1. Personalized Greeting
/*
let userName = prompt("Enter your name");
let age = Number(prompt("Enter your age"));
let year = new Date().getFullYear();
console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + (year - age));
*/

// 2. Currency Converter
/*
let egp = Number(prompt("Amount in EGP"));
let usd = (egp / 47.22).toFixed(2);
let eur = (egp / 54.35).toFixed(2);
let gbp = (egp / 61.95).toFixed(2);
console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
*/

// 3. Even or Odd Checker
/*
let num = Number(prompt("Enter an integer"));
if (num % 2 === 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}
*/

// 4. Time of Day Greeting
/*
let hour = 14;
if (hour < 12) {
  console.log("Good morning!");
} else if (hour < 18) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}
*/

// 5. Average Score Calculator
/*
let score1 = Number(prompt("First score"));
let score2 = Number(prompt("Second score"));
let score3 = Number(prompt("Third score"));
let average = (score1 + score2 + score3) / 3;
let result = "Fail";
if (average >= 50) {
  result = "Pass";
}
console.log("Average: " + average.toFixed(2) + ", Status: " + result);
*/

// 6. Simple Calculator
/*
let a = Number(prompt("First number"));
let b = Number(prompt("Second number"));
let operator = prompt("Enter +, -, * or /");
let answer;
switch (operator) {
  case "+": answer = a + b; break;
  case "-": answer = a - b; break;
  case "*": answer = a * b; break;
  case "/":
    if (b === 0) {
      console.log("Cannot divide by zero");
    } else {
      answer = a / b;
    }
    break;
  default: console.log("Invalid operator");
}
if (answer !== undefined) {
  console.log(a + " " + operator + " " + b + " = " + answer);
}
*/

// 7. Multiplication Table
/*
let number = Number(prompt("Enter a number"));
for (let i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + number * i);
}
*/

// 8. Even Numbers Printer
/*
let evens = "";
for (let i = 2; i <= 10; i += 2) {
  evens += i;
}
console.log(evens);
*/

// 9. Factorial Calculator
/*
let factorial = 1;
for (let i = 5; i >= 1; i--) {
  factorial *= i;
}
console.log(factorial);
*/

// 10. Smallest Integer Finder
/*
let n = 0;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/

// 11. Value Swapper
/*
let num1 = Number(prompt("First number"));
let num2 = Number(prompt("Second number"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/

// 12. Movie Access Checker
/*
let movieAge = Number(prompt("Enter your age"));
let ticket = prompt("Do you have a ticket? (yes/no)");
let hasTicket = Boolean(ticket === "yes");
if (movieAge >= 18 || hasTicket) {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}
*/

// 13. Largest Number Finder
/*
let x = Number(prompt("First number"));
let y = Number(prompt("Second number"));
let z = Number(prompt("Third number"));
let largest;
if (x >= y) {
  if (x >= z) {
    largest = x;
  } else {
    largest = z;
  }
} else {
  if (y >= z) {
    largest = y;
  } else {
    largest = z;
  }
}
console.log("Largest number is: " + largest);
*/

// 14. Salary Calculator
/*
let hours = Number(prompt("Hours worked"));
let rate = Number(prompt("Hourly rate"));
let regular;
let overtime = 0;
if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
}
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
*/

// 15. BMI Calculator
/*
let weight = Number(prompt("Weight in kg"));
let height = Number(prompt("Height in meters"));
let bmi = weight / (height * height);
let category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/

// 16. Shopping Cart Total
/*
let amount = Number(prompt("Purchase amount"));
let tax = amount * 10 / 100;
let discount = 0;
if (amount > 100) {
  discount = amount * 5 / 100;
}
let total = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + total);
*/

// 17. ATM Simulator
/*
let operation = Number(prompt("1: Balance, 2: Withdraw, 3: Deposit"));
let balance = Number(prompt("Current balance"));
switch (operation) {
  case 1:
    console.log("Your balance is: $" + balance);
    break;
  case 2:
    let withdrawal = Number(prompt("Amount to withdraw"));
    if (withdrawal <= 0) {
      console.log("Invalid amount");
    } else if (withdrawal > balance) {
      console.log("Insufficient funds");
    } else {
      balance -= withdrawal;
      console.log("Withdrew $" + withdrawal + ". New balance: $" + balance);
    }
    break;
  case 3:
    let deposit = Number(prompt("Amount to deposit"));
    if (deposit > 0) {
      balance += deposit;
      console.log("Deposited $" + deposit + ". New balance: $" + balance);
    } else {
      console.log("Invalid amount");
    }
    break;
  default:
    console.log("Invalid operation");
}
*/

// 18. FizzBuzz
/*
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/

// 19. Star Pattern Printer
/*
let rows;
do {
  rows = prompt("Enter a positive number of rows");
} while (rows !== null && (Number(rows) <= 0 || Number(rows) % 1 !== 0));
for (let i = 1; i <= Number(rows); i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}
*/

// 20. Sum of Digits
/*
let digits = prompt("Enter a positive integer");
let sum = 0;
for (let i = 0; i < digits.length; i++) {
  sum += Number(digits[i]);
}
console.log("Sum of digits: " + sum);
*/
