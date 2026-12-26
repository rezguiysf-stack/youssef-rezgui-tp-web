// Jeu Pierre–Feuille–Ciseaux contre l'ordinateur.
const choixPossibles = ["pierre", "feuille", "ciseaux"];
let scoreJoueur = 0;
let scoreOrdinateur = 0;
let partieTerminee = false;
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const resultMessage = document.getElementById("resultMessage");
const versus = document.getElementById("versus");
const historyList = document.getElementById("historyList");
const choiceButtons = document.getElementsByClassName("choice");

function jouer(choixJoueur) {
  if (partieTerminee) return;
  const choixOrdinateur = choixPossibles[Math.floor(Math.random() * choixPossibles.length)];
  let resultat = "";
  if (choixJoueur === choixOrdinateur) {
    resultat = "Égalité !";
  } else if (
    (choixJoueur === "pierre" && choixOrdinateur === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdinateur === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdinateur === "feuille")
  ) {
    scoreJoueur++;
    resultat = "Vous gagnez cette manche !";
  } else {
    scoreOrdinateur++;
    resultat = "L'ordinateur gagne cette manche.";
  }
  playerScore.textContent = scoreJoueur;
  computerScore.textContent = scoreOrdinateur;
  versus.textContent = "Vous : " + choixJoueur + " | Ordinateur : " + choixOrdinateur;
  resultMessage.textContent = resultat;
  const ligne = document.createElement("li");
  ligne.textContent = choixJoueur + " contre " + choixOrdinateur + " — " + resultat;
  historyList.appendChild(ligne);
  if (scoreJoueur === 5 || scoreOrdinateur === 5) {
    partieTerminee = true;
    resultMessage.textContent = scoreJoueur === 5 ? "Bravo, vous avez gagné la partie !" : "L'ordinateur remporte la partie. Essayez encore !";
  }
}
for (let i = 0; i < choiceButtons.length; i++) {
  choiceButtons[i].addEventListener("click", function() {
    jouer(choiceButtons[i].getAttribute("data-choice"));
  });
}
document.getElementById("resetButton").addEventListener("click", function() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  partieTerminee = false;
  playerScore.textContent = "0";
  computerScore.textContent = "0";
  versus.textContent = "Vous : — | Ordinateur : —";
  resultMessage.textContent = "À vous de jouer !";
  historyList.textContent = "";
});
