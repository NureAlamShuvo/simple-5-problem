/*
🧩 Problem 5: Student Result Analyzer (Important 🔥)

একটা array দেওয়া থাকবে যেখানে student object আছে।

👉 কাজ:

যেসব student এর mark 50 বা তার বেশি, তারা pass

subject নাম string আকারে দেওয়া থাকবে (comma separated)

subject গুলো array বানাতে হবে

সব student এর জন্য একটা result array বানাতে হবে

Function Signature:
function studentResultAnalyzer(students) {

}

Input example:
[
  {
    name: "Rahim",
    marks: 65,
    subjects: "Math,English,Science"
  },
  {
    name: "Karim",
    marks: 40,
    subjects: "Math,English"
  }
]


📌 Output behavior:

pass/fail add করতে হবে

subjects → string → array

📌 Real life use:
School / coaching management system
*/ 

function studentResultAnalyzer(students){
    for(let studentResult of students){
        if(studentResult.marks >= 50){
            studentResult["result"] = "pass";   
        }
        else{
            studentResult["result"] = "fail";
        }
    }
    return students;
}
const arrayOfResult = [
  {
    name: "Rahim",
    marks: 65,
    subjects: "Math,English,Science"
  },
  {
    name: "Karim",
    marks: 40,
    subjects: "Math,English"
  }
];
const resultArrInto = studentResultAnalyzer(arrayOfResult);
console.log(resultArrInto);
