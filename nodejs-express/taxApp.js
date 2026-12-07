const calculateTax = require("./taxCalculator");

const productPrice = 1000;
const taxRate = 15;

const tax = calculateTax(productPrice, taxRate);

console.log("Product Price:", productPrice);
console.log("Tax Rate:", taxRate + "%");
console.log("Tax Amount:", tax);
console.log("Total Including Tax:", productPrice + tax);