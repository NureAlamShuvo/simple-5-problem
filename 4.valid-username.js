/*
🧩 Problem 4: Username Validator System

একটা array দেওয়া থাকবে যেখানে username আছে।

👉 Rules:

username এর length কমপক্ষে 5

username এর মধ্যে space থাকা যাবে না

username এর মধ্যে "@" থাকলে invalid

👉 কাজ:

valid username গুলো আলাদা array তে রাখো

invalid username গুলো আলাদা array তে রাখো

একটা object হিসেবে return করো

Function Signature:
function validateUsernames(usernames) {

}


📌 Hint concepts:

.includes()

string length

array loop

object return

📌 Real life use:
Signup / registration validation
*/  

function validateUsernames(usernames){
    let validUserName = [];
    let inValidUserName = [];
    for(let checkUserName of usernames){
        if(checkUserName >= "5" && !checkUserName.includes(' ') && !checkUserName.includes("@")){
            validUserName.push(checkUserName);
        }
        else{
            inValidUserName.push(checkUserName);
        }
    }
    return {
        "Valid Username" : validUserName,
        "Invalid Username" : inValidUserName,
    }
}
const arrayOfString = [
    "iamshuvo", "@hirob", "nirob hasan", "mynameisnirob", "@NureAlamshuvo"
];
const arrInto = validateUsernames(arrayOfString);
console.log(arrInto);