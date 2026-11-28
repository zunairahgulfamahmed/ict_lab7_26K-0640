let cart = ["Apple", "Bread", "Milk"];
let backup = cart;
backup.push("Eggs");
console.log(cart);
console.log(backup);

let a = 10;
let b = a;
b = 50;
console.log(a);
console.log(b);



backup = [...cart];
backup.push("Butter");
console.log(cart);
console.log(backup);