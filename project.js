const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
function askGuess() {
  rl.question('Guess a number between 1 and 100: ', (input) => {
    const guess = Number(input);
    attempts++;
    if (isNaN(guess)) {
      console.log("That's not a number! Try again.");
    } else if (guess < secretNumber) {
      console.log("Too low!");
    } else if (guess > secretNumber) {
      console.log("Too high!");
    } else {
      console.log(`🎉 Correct! You guessed it in ${attempts} attempts.`);
      rl.close();
      return;
    }
    askGuess();
  });
}
console.log("Welcome to the Number Guessing Game!");
askGuess();