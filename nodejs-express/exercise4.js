const products = [
    {
        productName: "Bluetooth Speaker",
        price: 250,
        stockQuantity: 10
    },
    {
        productName: "SQL for Beginners",
        price: 350,
        stockQuantity: 5
    },
    {
        productName: "Basketball",
        price: 180,
        stockQuantity: 0
    }
];


//Filter products that have stock available
const availableProducts = products.filter(
	product => product.stockQuantity >0
);

//Display available products

console.log("Products currently in stock:");
console.log(availableProducts);