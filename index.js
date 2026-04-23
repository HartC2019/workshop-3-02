let score = 0;

// Q1

let question1 = prompt(`What is the name of the 4th month?
    A. April
    B. May`);

if (answer1 !== "a" && answer1 !== "b") {
  alert("Please enter a or b");
} else if (answer1 === "a") {
  alert("That is correct. +1 point");
  score++;
} else {
  alert("That is incorrect.");
}

// Q2

let question2 = prompt(`What is 2 + 2?
    A. 10
    B. 4`);

if (answer2 !== "a" && answer2 !== "b") {
  alert("Please answer a or b");
} else if (answer2 === "b") {
  alert("That is correct. +1 point");
  score++;
} else {
  alert("That is incorrect.");
}

// Q3

let question3 = prompt(`What 5th letter of the alphabet?
    A. Z
    B. E`);

if (answer3 !== "a" && answer3 !== "b") {
  alert("Please answer a or b");
} else if (answer2 === "b") {
  alert("That is correct. +1 point");
  score++;
} else {
  alert("That is incorrect.");
}

alert(`You made a ${score} out of 3`);
