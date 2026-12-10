const validator = require("validator");

const email1 = "akwasi@example.com";
const email2 = "akwasi.example.com";

console.log("Email 1 valid:", validator.isEmail(email1));
console.log("Email 2 valid:" , validator.isEmail(email2));