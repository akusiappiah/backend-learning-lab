const productService = require("./productService");

console.log("ALL PRODUCTS:");
console.log(productService.getAllProducts());

console.log("AVAILABLE PRODUCTS:");
console.log(productService.getAvailableProducts());