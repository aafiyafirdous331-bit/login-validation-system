let cart = [100, 200, 300, 400];

let total = cart.reduce((sum, price) => sum + price, 0);

console.log("Total:", total);