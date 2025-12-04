console.log(`Hello, World!`);

function guessNumberGame() {
  // Generate a random number between 1 and 10
  const secretNumber = Math.floor(Math.random() * 10) + 1;
  let guess = null;

  // Keep looping until the user guesses correctly
  while (guess !== secretNumber) {
    // Ask the user for their guess
    const input = prompt("Guess a number between 1 and 10:");
    guess = Number(input);

    // Validate input
    if (isNaN(guess)) {
      alert("Please enter a valid number!");
      continue;
    }

    // Give feedback
    if (guess < secretNumber) {
      alert("Too low! Try again.");
    } else if (guess > secretNumber) {
      alert("Too high! Try again.");
    } else {
      alert(`🎉 Correct! The number was ${secretNumber}.`);
    }
  }
}

// To start the game:
guessNumberGame();