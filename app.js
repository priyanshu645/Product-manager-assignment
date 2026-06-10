const product = require("./productFunctions");

// 1
console.log(product.searchByName("laptop"));

// 2
console.log(product.searchByPrice(7800));

// 3
console.log(product.above5000());

// 4
console.log(product.below5000());

// 5
console.log(product.countProducts());

// 6
console.log(product.mostExpensive());

// 7
console.log(product.cheapest());

// 8
console.log(product.addProduct({name: "keyboard",price: 2500}));

// 9
console.log(product.deleteProduct("tab"));

// 10
console.log(product.updatePrice("mobile", 60000));

// 11
console.log(product.getNames());

// 12
console.log(product.getPrices());

// 13
console.log(product.productExists("laptop"));

// 14
console.log(product.qualityCategory());

// 15
console.log(product.betweenPrice(5000, 50000));

// 16
console.log(product.sortAsc());

// 17
console.log(product.sortDesc());

// 18
console.log(product.addGST());

// 19
console.log(product.inventoryValue());

// 20
console.log(product.productReport());