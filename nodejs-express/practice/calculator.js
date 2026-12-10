//Function to calculate product value
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function to calculate discount
function calculateDiscount(price, discountPercentage) {
    return price * (discountPercentage / 100);
}

//Export both functions
module.exports = {
	calculateTotal,
	calculateDiscount
};