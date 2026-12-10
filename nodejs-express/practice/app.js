//Import functions from calculator.js
const calculator = require("./calculator");

//Product information
const productName = "Bluetooth Speaker";
const price = 250;
const quantity = 4;

//Perform calculations
const total = calculator.calculateTotal(price, quantity);

const discount = calculator.calculateDiscount(total , 10);

//Display results
console.log("Product:", productName);
console.log("Total before discount:", total);
console.log("Discount:", discount);
console.log("Final price:",total - discount);