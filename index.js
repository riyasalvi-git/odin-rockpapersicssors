// declare initial variables
let humanScore = 0;
let computerScore = 0;
let round = 0;
let getHumanChoice;
const rockbut = document.querySelector('.rockbut');
const paperbut = document.querySelector('.paperbut');
const scissorsbut = document.querySelector('.scissorsbut');
const mainDiv = document.querySelector('.div');
const results = document.createElement('div');
const winner = document.createElement('div');

//get computer choice
function getComputerChoice() {
	let choice;
	let num = Math.floor(Math.random() * 3);
	switch (num) {
		case 0:
			choice = "rock";
			break;
		case 1:
			choice = "paper";
			break;
		case 2:
			choice = "scissors";
			break;
	}
	return choice;
}

// get human Choice
rockbut.addEventListener("click", () => {
	getHumanChoice = "rock";
	playGame();
});

paperbut.addEventListener("click", () => {
	getHumanChoice = "paper";
	playGame();
});

scissorsbut.addEventListener("click", () => {
	getHumanChoice = "scissors";
	playGame();
});
//  evaluate the number of rounds with if/else to see if have to play or just print the winner
function playGame() {
	let computerChoice = getComputerChoice();
	let humanChoice = getHumanChoice;
	playRound(humanChoice, computerChoice);
	if (computerScore === 5) {
		mainDiv.appendChild(winner);
		winner.textContent = "Computer wins! Computer score is " + computerScore + " while your score is " + humanScore + ".";
	}
	else if (humanScore === 5) {
		mainDiv.appendChild(winner);
		winner.textContent = "You win! Your score is " + humanScore + " while computer score is " + computerScore + ".";
	}
}

function playRound(humanChoice, computerChoice) {
	let message;
	switch (true) {
		case (humanChoice === "rock" && computerChoice === "scissors"):
			++humanScore;
			message = "You win! Rock beats scissors!";
			break;
		case (humanChoice === "rock" && computerChoice === "paper"):
			++computerScore;
			message = "You lose! Paper beats rock!";
			break;
		case (humanChoice === "paper" && computerChoice === "scissors"):
			++computerScore;
			message = "You lose! Scissors beats paper!";
			break;
		case (humanChoice === "paper" && computerChoice === "rock"):
			++humanScore;
			message = "You win! Paper beats rock!";
			break;
		case (humanChoice === "scissors" && computerChoice === "rock"):
			++computerScore;
			message = "You lose! Rock beats scissors!";
			break;
		case (humanChoice === "scissors" && computerChoice === "paper"):
			++humanScore;
			message = "You win! Scissors beats paper!";
			break;
		case (humanChoice === computerChoice):
			message = "Oops! Its a tie!";
			break;
	}

	mainDiv.appendChild(results);
	results.textContent = "You chose " + humanChoice.toUpperCase() + " and computer chose " + computerChoice.toUpperCase() + "." + "\n" + message + " Your score is " + humanScore + " and computer score is " + computerScore;
}

