function rollDice() {

    const numOfDice = document.getElementById("numDice").value;
    const diceResults = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");

    const values= [];
    const images = [];
    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        images.push(`<img src="dice-png/dice${roll}.jpg" alt="A six-sided die face showing ${roll} in a simple game setting">`);
    }

    diceResults.textContent = `You rolled: ${values.join(", ")}`;
    diceImages.innerHTML = images.join("");
}