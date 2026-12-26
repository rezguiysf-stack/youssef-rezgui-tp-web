// Deux fonctionnalités : validation du formulaire et boutons de navigation / thème.
const formulaire = document.getElementById("contactForm");
formulaire.addEventListener("submit", function(event) {
  event.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const retour = document.getElementById("formMessage");
  if (nom.length < 2 || email.indexOf("@") === -1 || message.length < 5) {
    retour.textContent = "Veuillez remplir correctement tous les champs.";
    retour.style.color = "#c0392b";
  } else {
    retour.textContent = "Merci " + nom + ", votre formulaire est valide (démo locale).";
    retour.style.color = "green";
    formulaire.reset();
  }
});
document.getElementById("topButton").addEventListener("click", function() {
  window.scrollTo({top: 0, behavior: "smooth"});
});
document.getElementById("themeButton").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});
