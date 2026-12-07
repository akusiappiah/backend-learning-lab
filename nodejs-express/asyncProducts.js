
const products = [
    { productName: "Bluetooth Speaker", price: 250 },
    { productName: "SQL for Beginners", price: 350 },
    { productName: "Basketball", price: 180 }
];

function getProducts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(products);
        }, 1000);
    });
}

async function displayProducts() {
    try {
        console.log("Starting product retrieval...");

        const result = await getProducts();

        console.log("Products retrieved:");
        console.log(result);

    } catch (error) {
        console.log("An error occurred:");
        console.log(error.message);
    }
}

displayProducts();

console.log("Application continues running.");
