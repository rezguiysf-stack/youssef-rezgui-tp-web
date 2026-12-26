// Convertisseur avec trois catégories : longueur, masse et température.
const category = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const units = {
  length: {m: "Mètre (m)", km: "Kilomètre (km)", cm: "Centimètre (cm)", mm: "Millimètre (mm)"},
  mass: {kg: "Kilogramme (kg)", g: "Gramme (g)", mg: "Milligramme (mg)", t: "Tonne (t)"},
  temperature: {c: "Celsius (°C)", f: "Fahrenheit (°F)", k: "Kelvin (K)"}
};
function fillUnits() {
  const liste = units[category.value];
  fromUnit.textContent = "";
  toUnit.textContent = "";
  for (const code in liste) {
    const option1 = document.createElement("option");
    option1.value = code;
    option1.textContent = liste[code];
    const option2 = option1.cloneNode(true);
    fromUnit.appendChild(option1);
    toUnit.appendChild(option2);
  }
  if (toUnit.options.length > 1) toUnit.selectedIndex = 1;
  result.textContent = "—";
  errorMessage.textContent = "";
}
function toBase(valeur, unite, type) {
  if (type === "length") {
    const facteurs = {m: 1, km: 1000, cm: 0.01, mm: 0.001};
    return valeur * facteurs[unite];
  }
  if (type === "mass") {
    const facteurs = {kg: 1, g: 0.001, mg: 0.000001, t: 1000};
    return valeur * facteurs[unite];
  }
  if (unite === "c") return valeur;
  if (unite === "f") return (valeur - 32) * 5 / 9;
  return valeur - 273.15;
}
function fromBase(valeur, unite, type) {
  if (type === "length") {
    const facteurs = {m: 1, km: 1000, cm: 0.01, mm: 0.001};
    return valeur / facteurs[unite];
  }
  if (type === "mass") {
    const facteurs = {kg: 1, g: 0.001, mg: 0.000001, t: 1000};
    return valeur / facteurs[unite];
  }
  if (unite === "c") return valeur;
  if (unite === "f") return valeur * 9 / 5 + 32;
  return valeur + 273.15;
}
function convert() {
  const valeur = Number(valueInput.value);
  if (valueInput.value.trim() === "" || !Number.isFinite(valeur)) {
    errorMessage.textContent = "Saisissez une valeur numérique.";
    result.textContent = "—";
    return;
  }
  if (category.value === "temperature" && fromUnit.value === "k" && valeur < 0) {
    errorMessage.textContent = "La température en Kelvin ne peut pas être négative.";
    result.textContent = "—";
    return;
  }
  const base = toBase(valeur, fromUnit.value, category.value);
  const converted = fromBase(base, toUnit.value, category.value);
  if (category.value === "temperature" && toUnit.value === "k" && converted < 0) {
    errorMessage.textContent = "Le résultat serait inférieur au zéro absolu.";
    result.textContent = "—";
    return;
  }
  errorMessage.textContent = "";
  result.textContent = Number(converted.toFixed(4)).toString() + " " + toUnit.value.toUpperCase();
}
category.addEventListener("change", fillUnits);
document.getElementById("convertButton").addEventListener("click", convert);
document.getElementById("swapButton").addEventListener("click", function() {
  const temporaire = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = temporaire;
  if (valueInput.value.trim() !== "") convert();
});
valueInput.addEventListener("input", function() {
  if (valueInput.value.trim() !== "") convert();
});
fromUnit.addEventListener("change", convert);
toUnit.addEventListener("change", convert);
fillUnits();
