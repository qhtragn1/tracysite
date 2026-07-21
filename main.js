// Declare the global variables
let randomNumber = Math.ceil(Math.random()*100);

console.log(randomNumber);

//initiate a counter
let count = 0;

let resultPara = document.querySelector(`#result`);

let guessBtn = document.querySelector(`button`);

function numGame() {
    let strGuess = document.querySelector(`#myNumber`).value;
    let guess = Number(strGuess)
    // console.log(typeof(guess))

    //first case --> no number is entered
    if(guess === 0) {
        resultPara .textContent = `Please enter a number.`
    } else if (guess < randomNumber) {
        count++
        resultPara .textContent = `Guess number ${count}: too low! Try again ~.`
    } else if (guess > randomNumber) {
        count++
        resultPara .textContent = `Guess number ${count}: too high! Try again ~.`
    } 

    else{
        resultPara .textContent = `You guessed my numner. It was ${randomNumber}`

    }

}