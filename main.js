// TODO #1: Print cafe name using console.log with %c (2 styles)

console.log(
    "%cGreen %cCafe",
    "color: green; font-size: 25px;",
    "color: orange; font-size: 25px;"
);

// TODO #2: Use console.warn and console.error

console.warn("Warning: Please check your order!");
console.error("Error: Something went wrong!");

// TODO #3: Use console.table to show project info

console.table({
    projectName: "Smart Receipt Generator",
    level: "Mid-Level",
    lessons: "001 to 018"
});

// TODO #4: Declare constants

const cafeName = "Green Cafe";
const taxRate = 0.10;
const serviceRate = 0.05;
const discountRate = 0.10;

// TODO #5: Declare variables

let customerName = "Sara Ali";
let tableNumber = 5;
let numberOfFriends = 3;

// TODO #6: Declare item prices and quantities

let coffeePrice = 80;
let coffeeQty = 2;

let teaPrice = 40;
let teaQty = 1;

let burgerPrice = 150;
let burgerQty = 2;

let juicePrice = 60;
let juiceQty = 3;

// TODO #7: Why not var?
/*
We use let and const instead of var because
let and const have block scope,
while var has function scope and may cause unexpected issues.
*/
// TODO #8: Invalid variable names

// let 2customer = "Sara"; 
// let customer-name = "Sara"; 
// let let = 10;
// let @customer = "Sara";

// TODO #9: Use typeof

console.log(typeof cafeName);
console.log(typeof taxRate);
console.log(typeof serviceRate);
console.log(typeof discountRate);

console.log(typeof customerName);
console.log(typeof tableNumber);
console.log(typeof numberOfFriends);

console.log(typeof coffeePrice);
console.log(typeof coffeeQty);

console.log(typeof teaPrice);
console.log(typeof teaQty);

console.log(typeof burgerPrice);
console.log(typeof burgerQty);

console.log(typeof juicePrice);
console.log(typeof juiceQty);

// TODO #10: Difference between "10" and 10

console.log(typeof "10");
console.log(typeof 10);

// TODO #11: Calculate each item total

let coffeeTotal = coffeePrice * coffeeQty;
let teaTotal = teaPrice * teaQty;
let burgerTotal = burgerPrice * burgerQty;
let juiceTotal = juicePrice * juiceQty;

// TODO #12: Calculate subtotal

let subtotal = coffeeTotal + teaTotal + burgerTotal + juiceTotal;

// TODO #13: Calculate discount

let discountAmount = subtotal * discountRate;
let discountedSubtotal = subtotal - discountAmount;

// TODO #14: Calculate tax and service

let taxAmount = discountedSubtotal * taxRate;
let serviceAmount = discountedSubtotal * serviceRate;

// TODO #15: Calculate final total

let finalTotal = discountedSubtotal + taxAmount + serviceAmount;

// TODO #16: Split total between friends

let amountPerFriend = finalTotal / numberOfFriends;

// TODO #17: Calculate remainder using %

let remainder = Math.floor(finalTotal) % numberOfFriends;

// TODO #18: Calculate total after 2 years with 5% yearly increase

let totalAfterTwoYears = finalTotal * (1.05 ** 2);


// TODO #19: Receipt header using \n and \t

let receiptHeader = "\n\t===== GREEN CAFE =====\n\t   Your Happy Place\n";

console.log(receiptHeader);

// TODO #20: Use escape sequences for quotes

let quotationMessage = "The customer said: \"The coffee is great!\"";

console.log(quotationMessage);

// TODO #21: Use escaped backslash

let filePath = "C:\\Cafe\\Receipts\\receipt.txt";

console.log(filePath);

// TODO #22: Build receipt using concatenation

let receiptWithPlus =
    "========== " + cafeName + " ==========\n" +
    "Customer: " + customerName + "\n" +
    "Table: " + tableNumber + "\n" +
    "Friends: " + numberOfFriends + "\n" +
    "------------------------------\n" +
    "Coffee: " + coffeeQty + " x " + coffeePrice + " = " + coffeeTotal + "\n" +
    "Tea: " + teaQty + " x " + teaPrice + " = " + teaTotal + "\n" +
    "Burger: " + burgerQty + " x " + burgerPrice + " = " + burgerTotal + "\n" +
    "Juice: " + juiceQty + " x " + juicePrice + " = " + juiceTotal + "\n" +
    "------------------------------\n" +
    "Subtotal: " + subtotal.toFixed(2) + "\n" +
    "Discount: -" + discountAmount.toFixed(2) + "\n" +
    "Tax: " + taxAmount.toFixed(2) + "\n" +
    "Service: " + serviceAmount.toFixed(2) + "\n" +
    "Final Total: " + finalTotal.toFixed(2) + "\n" +
    "Per Friend: " + amountPerFriend.toFixed(2) + "\n" +
    "Remainder: " + remainder + "\n" +
    "After 2 Years: " + totalAfterTwoYears.toFixed(2) + "\n" +
    "==============================";

// TODO #23: Build same receipt using template literals

let receiptWithTemplate = `
========== ${cafeName} ==========
Customer: ${customerName}
Table: ${tableNumber}
Friends: ${numberOfFriends}
------------------------------
Coffee: ${coffeeQty} x ${coffeePrice} = ${coffeeTotal}
Tea: ${teaQty} x ${teaPrice} = ${teaTotal}
Burger: ${burgerQty} x ${burgerPrice} = ${burgerTotal}
Juice: ${juiceQty} x ${juicePrice} = ${juiceTotal}
------------------------------
Subtotal: ${subtotal.toFixed(2)}
Discount: -${discountAmount.toFixed(2)}
Tax: ${taxAmount.toFixed(2)}
Service: ${serviceAmount.toFixed(2)}
Final Total: ${finalTotal.toFixed(2)}
Per Friend: ${amountPerFriend.toFixed(2)}
Remainder: ${remainder}
After 2 Years: ${totalAfterTwoYears.toFixed(2)}
==============================
`;

// TODO #24: Print both receipts

console.log("Receipt using Concatenation:");
console.log(receiptWithPlus);

console.log("Receipt using Template Literals:");
console.log(receiptWithTemplate);

// TODO #25: Print receipt on the page

document.write("<pre>" + receiptWithTemplate + "</pre>");

// TODO #26: Show final total and per-friend amount

alert(
    "Final Total: " + finalTotal.toFixed(2) +
    "\nAmount Per Friend: " + amountPerFriend.toFixed(2)
);
