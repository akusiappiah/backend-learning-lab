const products = [
    { productName: "Bluetooth Speaker", price: 250, stockQuantity: 10 },
    { productName: "SQL for Beginners", price: 350, stockQuantity: 5 },
    { productName: "Basketball", price: 180, stockQuantity: 0 }
];

function getAllProducts() {
    return products;
}

function getAvailableProducts() {
    return products.filter(product => product.stockQuantity > 0);
}

module.exports = {
    getAllProducts,
    getAvailableProducts
};