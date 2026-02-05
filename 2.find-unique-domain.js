/*
🧩 Problem 2: Email Domain Extractor

একটা array দেওয়া থাকবে যেখানে অনেক email address আছে।

👉 কাজ:

প্রতিটা email থেকে domain অংশ বের করতে হবে

domain গুলোকে একটা array হিসেবে return করতে হবে

duplicate domain থাকলে একবারই রাখবে

Function Signature:
function getUniqueDomains(emailArray) {

}

Input example:
[
  "user1@gmail.com",
  "user2@yahoo.com",
  "admin@gmail.com",
  "test@outlook.com"
]


📌 Hint concepts:

.split("@")

.includes()

array + string

📌 Real life use:
Company email analysis / marketing data
*/ 

function  getUniqueDomains(emailArray){
    let countDomain = [];
    for(let emailArr of emailArray){
        let strToArr = emailArr.split("@");
        let domain = strToArr[1];
        if(!countDomain.includes(domain)){
            countDomain.push(domain);
        }
    }
    return countDomain;
}
const arrEmail = [
  "user1@gmail.com",
  "user2@yahoo.com",
  "admin@gmail.com",
  "test@outlook.com"
];
const emailInto = getUniqueDomains(arrEmail);
console.log(emailInto);
