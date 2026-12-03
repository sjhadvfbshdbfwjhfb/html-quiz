let score = 0;

alert("Welcome to Computer Basics Quiz!");

let q1 = prompt("1. What is the full form of CPU?\nA. Central Processing Unit\nB. Control Power Unit\nC. Computer Processing User");

if (q1 && q1.toUpperCase() === "A") {
    score++;
    alert("Correct!");
} else {
    alert("Wrong! Answer: A");
}

let q2 = prompt("2. Which device is used for typing?\nA. Monitor\nB. Keyboard\nC. Printer");

if (q2 && q2.toUpperCase() === "B") {
    score++;
    alert("Correct!");
} else {
    alert("Wrong! Answer: B");
}

let q3 = prompt("3. Which one is an operating system?\nA. Google\nB. HTML\nC. Windows");

if (q3 && q3.toUpperCase() === "C") {
    score++;
    alert("Correct!");
} else {
    alert("Wrong! Answer: C");
}

let q4 = prompt("4. Which memory is temporary?\nA. RAM\nB. ROM\nC. Hard Disk");

if (q4 && q4.toUpperCase() === "A") {
    score++;
    alert("Correct!");
} else {
    alert("Wrong! Answer: A");
}

let q5 = prompt("5. Which language is used to style websites?\nA. Python\nB. CSS\nC. SQL");

if (q5 && q5.toUpperCase() === "B") {
    score++;
    alert("Correct!");
} else {
    alert("Wrong! Answer: B");
}

alert("Quiz Completed!\nYour Score: " + score + "/5");

if (score === 5) {
    alert("Excellent!");
} else if (score >= 3) {
    alert("Good Job!");
} else {
    alert("Keep Practicing!");
}

console.log("Final Score: " + score + "/5");