const firstDie = document.querySelector(".img1");
const secondDie = document.querySelector(".img2");
const result = document.getElementById("round-result");

function rollDie(image) {
  const value = Math.floor(Math.random() * 6) + 1;
  image.src = "images/dice" + value + ".png";
  image.alt = "Rolled " + value;
  return value;
}

function rollRound() {
  const first = rollDie(firstDie);
  const second = rollDie(secondDie);
  if (first === second) {
    result.textContent = "Draw";
  } else {
    const winner = first > second ? 1 : 2;
    result.textContent = "Player " + winner + " wins";
  }
}

document.getElementById("roll-dice").addEventListener("click", rollRound);
rollRound();
