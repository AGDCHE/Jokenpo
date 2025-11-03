const result = document.querySelector(".result")
const userScore = document.querySelector(".user")
const computerScore = document.querySelector(".computer")

let user = 0
let computer = 0

const GAME_OPTION = {
    ROCK: "rock",
    PAPER: "paper",
    SCISSORS: "scissors"
}

const playHuman = (humanchoise) => {
play (humanchoise, playMachine())
}

const playMachine = () => {
    const machinechoise = [GAME_OPTION.ROCK, GAME_OPTION.PAPER, GAME_OPTION.SCISSORS]
    const randomNumber = Math.floor(Math.random() * 3)

    return machinechoise[randomNumber]
}

const play = (human, machine) => {

if (human === machine) {
   result.innerHTML = "Deu Empate!"
} else if ((human === GAME_OPTION.ROCK && machine === GAME_OPTION.SCISSORS) || 
(human === GAME_OPTION.PAPER && machine === GAME_OPTION.ROCK) || 
(human === GAME_OPTION.SCISSORS && machine === GAME_OPTION.PAPER)) {
    user++
    userScore.innerHTML = user 
    result.innerHTML = "Você Venceu!"
} else {
    computer++
    computerScore.innerHTML = computer
    result.innerHTML = "Você Perdeu!"
}
}