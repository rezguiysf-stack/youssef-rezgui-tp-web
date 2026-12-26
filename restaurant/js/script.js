// Menu hamburger : ouverture et fermeture sur petit écran.
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
menuButton.addEventListener("click", function() {
  mainNav.classList.toggle("open");
  const ouvert = mainNav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", ouvert);
  menuButton.textContent = ouvert ? "✕" : "☰";
});
// Validation du formulaire de réservation.
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const nom = document.getElementById("clientName").value.trim();
  const date = document.getElementById("bookingDate").value;
  const personnes = Number(document.getElementById("guests").value);
  const aujourdHui = new Date();
  aujourdHui.setHours(0, 0, 0, 0);
  const dateChoisie = new Date(date);
  const message = document.getElementById("bookingMessage");
  if (nom.length < 2 || date === "" || dateChoisie < aujourdHui || personnes < 1 || personnes > 20) {
    message.textContent = "Vérifiez le nom, la date et le nombre de personnes (1 à 20).";
    message.style.color = "#c0392b";
  } else {
    message.textContent = "Demande de réservation enregistrée pour " + nom + " (" + personnes + " personne(s)).";
    message.style.color = "green";
    bookingForm.reset();
  }
});
