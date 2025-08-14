console.log("welcome player");

function human() {
  let input = prompt("choose your weapon");
  prompt();
}

function computer() {
  let n = Math.random() * 3;
  if (n < 1) return "rock";
  else if (n > 1 && n < 2) return "paper";
  else return "scissors";
}

console.log(`the computer chose ${computer()}`);
console.log("Welcome player!");

function human() {
  let str = prompt(
    "Choose your weapon: rock, paper, or scissors"
  ).toLowerCase();
  return str;
}

function computer() {
  let n = Math.floor(Math.random() * 3);
  if (n === 0) return "rock";
  else if (n === 1) return "paper";
  else return "scissors";
}

let playerChoice = human();
let computerChoice = computer();

console.log(`You chose ${playerChoice}`);
console.log(`The computer chose ${computerChoice}`);

if (playerChoice === computerChoice) {
  console.log("It's a tie!");
} else if (
  (playerChoice === "rock" && computerChoice === "scissors") ||
  (playerChoice === "paper" && computerChoice === "rock") ||
  (playerChoice === "scissors" && computerChoice === "paper")
) {
  console.log("You win!");
} else {
  console.log("You lose!");
}
