/*
🧩 Problem 1: Word Usage Counter (Text Analysis)

তোমাকে একটা paragraph (string) দেওয়া হবে।

👉 কাজ:

paragraph টাকে word-wise ভেঙে ফেলতে হবে

কোন word কয়বার আছে সেটা object আকারে count করতে হবে

সব word lowercase ধরে হিসাব করতে হবে

Function Signature:
function wordUsageCounter(paragraph) {

}

Input example:
"I Love JS and I love coding with JS"

Expected behavior:

string → split করে array

array loop করে object বানানো

output হবে একটা object

📌 Real life use:
Blog / article এ কোন শব্দ কতবার ব্যবহার হয়েছে
*/

function wordUsageCounter (pragraph) {
    let strToArr = pragraph.split(" ");
    let countWord = {};
    for (let pra of strToArr) {
        let lowerCaseWord = pra.toLocaleLowerCase();
        if (countWord.hasOwnProperty(lowerCaseWord)) {
            countWord[lowerCaseWord]++;
        }
        else{
            countWord[lowerCaseWord] = 1;
        }
    }
    return countWord;
}
const str = "I Love JS and I love coding with JS";
const strInto = wordUsageCounter(str);
console.log(strInto);