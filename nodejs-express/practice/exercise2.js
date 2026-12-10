//Function to calculate total product value

function calculateTotal(price,quantity){
  return price*quantity;
}

//Product details
const productName= "SQL for Beginners";
const price = 350;
const quantity=3;

//Calculate total value
const total= calculateTotal(price,quantity);

//Display results

console.log("Product:",productName);
console.log("Unit Price:", price);
console.log("Quantity:", quantity);
console.log("Total Value:", total);