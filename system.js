let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = "Draw a card to begin!"

let startButton = document.querySelector("#start-button")
let messageEl = document.querySelector("#message-el")
let drawEl = document.querySelector("#draw-button")

let sumEl = document.querySelector("#sum-el")
let cardsEl = document.querySelector("#cards-el")

function randomCard() {
    let randomNum = Math.floor(Math.random()*13) + 1
    if (randomNum > 10) {
        return 10
    } else if (randomNum === 1) {
        return 11
    } else {
        return randomNum
    }
}   

function checkGame() {
    if (sum < 21) {
        message = "Want to draw another card?"
    } else if (sum === 21) {
        message = "Blackjack! Incredible!"
        hasBlackJack = true
    } else {
        message = "Oh no! You're out of the game..."
        isAlive = false
    }
    messageEl.textContent = message
}

startButton.addEventListener("click", () => {
    cards = []
    isAlive = true
    messageEl.textContent = "Draw a card to begin!"
    sum = 0
    sumEl.textContent = "Sum: " + sum
    cardsEl.textContent = "Cards: "
    hasBlackJack = false
})

drawEl.addEventListener("click", () => {
    if (isAlive && !hasBlackJack) {
        let card = randomCard()
        cards.push(card)
        sum += card
        cardsEl.textContent = "Cards: " + cards.join(" ")
        sumEl.textContent = "Sum: " + sum
        checkGame()
    } else {
        messageEl.textContent = "Press START GAME to restart."
    }
})