let products = [
    { name: "laptop", price: 78000 },
    { name: "tab", price: 7800 },
    { name: "mobile", price: 58000 }
];

// 1. Search product by name
function searchByName(name) {
    return products.find(p => p.name == name);
}

// 2. Search product by price
function searchByPrice(price) {
    return products.filter(p => p.price == price);
}

// 3. Display products above ₹5000
function above5000() {
    return products.filter(p => p.price > 5000);
}

// 4. Display products below ₹5000
function below5000() {
    return products.filter(p => p.price < 5000);
}

// 5. Count total products
function countProducts() {
    return products.length;
}

// 6. Most expensive product
function mostExpensive() {
    return products.reduce((max, p) =>
        p.price > max.price ? p : max
    );
}

// 7. Cheapest product
function cheapest() {
    return products.reduce((min, p) =>
        p.price < min.price ? p : min
    );
}

// 8. Add new product
function addProduct(newProduct) {
    products.push(newProduct);
    return products;
}

// 9. Delete product by name
function deleteProduct(name) {
    products = products.filter(p => p.name != name);
    return products;
}

// 10. Update product price
function updatePrice(name, newPrice) {
    products.forEach(p => {
        if (p.name == name) {
            p.price = newPrice;
        }
    });
    return products;
}

// 11. Display only names
function getNames() {
    return products.map(p => p.name);
}

// 12. Display only prices
function getPrices() {
    return products.map(p => p.price);
}

// 13. Check product exists
function productExists(name) {
    return products.some(p => p.name == name);
}

// 14. Good & Low Quality
function qualityCategory() {
    return {
        goodQuality: products.filter(p => p.price >= 50000),
        lowQuality: products.filter(p => p.price < 50000)
    };
}

// 15. Search between prices
function betweenPrice(min, max) {
    return products.filter(
        p => p.price >= min && p.price <= max
    );
}

// 16. Sort ascending
function sortAsc() {
    return [...products].sort((a, b) => a.price - b.price);
}

// 17. Sort descending
function sortDesc() {
    return [...products].sort((a, b) => b.price - a.price);
}

// 18. Add 18% GST
function addGST() {
    return products.map(p => ({
        name: p.name,
        price: p.price,
        gstPrice: p.price * 1.18
    }));
}

// 19. Total inventory value
function inventoryValue() {
    return products.reduce((sum, p) => sum + p.price, 0);
}

// 20. Product report
function productReport() {
    return products.map(p => ({
        name: p.name,
        price: p.price,
        quality: p.price >= 50000
            ? "Good Quality"
            : "Low Quality"
    }));
}

module.exports = { searchByName,searchByPrice, above5000,below5000,countProducts,mostExpensive, cheapest,addProduct,deleteProduct,updatePrice,getNames,getPrices, productExists,qualityCategory,betweenPrice,sortAsc, sortDesc,addGST, inventoryValue, productReport };