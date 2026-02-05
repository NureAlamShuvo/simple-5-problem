/*
🧩 Problem 3: Shopping Cart Summary

তোমাকে একটা shopping cart দেওয়া হবে (array of objects)।

👉 কাজ:

সব product এর total price বের করতে হবে

যেসব product এর price 1000 টাকার বেশি, শুধু সেগুলোর নাম আলাদা array তে রাখতে হবে

শেষে একটা summary object return করতে হবে

Function Signature:
function cartSummary(cartItems) {

}

Input example:
[
  { name: "Keyboard", price: 800 },
  { name: "Mouse", price: 1200 },
  { name: "Monitor", price: 15000 }
]

Summary object এর মধ্যে থাকবে:

totalPrice

expensiveItems (array)

📌 Real life use:
E-commerce checkout system
*/ 

function cartSummary(cartItems){
    let total = 0;
    for(let cartValue of cartItems){
        let price = cartValue.price;
        total += price;
    }
    let productName = [];
    for(let proName of cartItems){
        if(proName.price > 1000){
            productName.push(proName.name);
        }
    }
    return{
        totalPrice : total,
        expensiveItems : productName,
    }
}
const allProduct =[
  { name: "Keyboard", price: 800 },
  { name: "Mouse", price: 1200 },
  { name: "Monitor", price: 15000 }
];
const productInto = cartSummary(allProduct);
console.log(productInto);