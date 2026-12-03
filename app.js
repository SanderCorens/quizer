"use strict";

const onderwerpenScherm = document.getElementById("onderwerpen-scherm");
const quizScherm = document.getElementById("quiz-scherm");
const onderwerpenLijst = document.getElementById("onderwerpen");
const foutmelding = document.getElementById("foutmelding");
const kaart = document.getElementById("kaart");
const vorige = document.getElementById("vorige");
const volgende = document.getElementById("volgende");
let onderwerp;
let quizVragen = [];
let vraagIndex = 0;
let antwoordZichtbaar = false;

const onderwerpen = window.quizOnderwerpen || [];
const geldigOnderwerp = (item) => item && typeof item.titel === "string" && item.titel.trim() &&
  typeof item.beschrijving === "string" && Array.isArray(item.vragen) && item.vragen.length > 0 &&
  item.vragen.every((vraag) => vraag && typeof vraag.vraag === "string" && vraag.vraag.trim() &&
    typeof vraag.antwoord === "string" && vraag.antwoord.trim());

if (onderwerpen.length === 0 || !onderwerpen.every(geldigOnderwerp)) {
  foutmelding.textContent = "Een onderwerp ontbreekt of bevat ongeldige gegevens. Controleer de databestanden en de instructies in README.md.";
  foutmelding.hidden = false;
}

onderwerpen.filter(geldigOnderwerp).forEach((item, index) => {
  const knop = document.createElement("button");
  knop.type = "button";
  knop.className = "topic-card";
  const nummer = document.createElement("span");
  nummer.className = "topic-number";
  nummer.textContent = String(index + 1).padStart(2, "0") + " / ONDERWERP";
  const icoon = document.createElement("span");
  icoon.className = "topic-icon";
  icoon.setAttribute("aria-hidden", "true");
  icoon.textContent = index % 2 === 0 ? "✺" : "✳";
  const titel = document.createElement("span");
  titel.className = "topic-title";
  titel.textContent = item.titel;
  const beschrijving = document.createElement("span");
  beschrijving.className = "topic-description";
  beschrijving.textContent = item.beschrijving;
  const onderkant = document.createElement("span");
  onderkant.className = "topic-bottom";
  const aantal = document.createElement("span");
  const aantalVragen = maakUniekeVragen(item.vragen).length;
  aantal.textContent = `${aantalVragen} ${aantalVragen === 1 ? "VRAAG" : "VRAGEN"}`;
  const pijl = document.createElement("span");
  pijl.className = "topic-arrow";
  pijl.setAttribute("aria-hidden", "true");
  pijl.textContent = "↗";
  onderkant.append(aantal, pijl);
  knop.append(nummer, icoon, titel, beschrijving, onderkant);
  knop.addEventListener("click", () => startQuiz(item));
  onderwerpenLijst.append(knop);
});

function startQuiz(geselecteerdOnderwerp) {
  onderwerp = geselecteerdOnderwerp;
  quizVragen = maakWillekeurigeUniekeVragen(onderwerp.vragen);
  vraagIndex = 0;
  antwoordZichtbaar = false;
  onderwerpenScherm.hidden = true;
  quizScherm.hidden = false;
  document.getElementById("onderwerp-titel").textContent = onderwerp.titel;
  toonKaart();
  document.getElementById("terug").focus();
}

function maakWillekeurigeUniekeVragen(vragen) {
  const uniekeVragen = maakUniekeVragen(vragen);

  for (let i = uniekeVragen.length - 1; i > 0; i--) {
    const willekeurigeIndex = Math.floor(Math.random() * (i + 1));
    [uniekeVragen[i], uniekeVragen[willekeurigeIndex]] = [uniekeVragen[willekeurigeIndex], uniekeVragen[i]];
  }

  return uniekeVragen;
}

function maakUniekeVragen(vragen) {
  const uniekeVragen = [];
  const gezieneVragen = new Set();

  vragen.forEach((vraag) => {
    const sleutel = vraag.vraag.trim().toLowerCase().replace(/\s+/g, " ");
    if (!gezieneVragen.has(sleutel)) {
      gezieneVragen.add(sleutel);
      uniekeVragen.push(vraag);
    }
  });

  return uniekeVragen;
}

function toonKaart() {
  const item = quizVragen[vraagIndex];
  document.getElementById("voortgang").textContent = `${vraagIndex + 1} / ${quizVragen.length}`;
  document.getElementById("voortgang-balk").style.width = `${(vraagIndex + 1) / quizVragen.length * 100}%`;
  document.getElementById("kaart-label").textContent = antwoordZichtbaar ? "HET ANTWOORD" : "DE VRAAG";
  document.getElementById("kaart-tekst").textContent = antwoordZichtbaar ? item.antwoord : item.vraag;
  document.getElementById("kaart-hint").textContent = antwoordZichtbaar ? "Klik om de vraag weer te zien" : "Klik om het antwoord te zien";
  document.getElementById("kaart-status").textContent = `${antwoordZichtbaar ? "Antwoord" : "Vraag"}: ${antwoordZichtbaar ? item.antwoord : item.vraag}`;
  kaart.setAttribute("aria-label", antwoordZichtbaar ? "Toon de vraag" : "Toon het antwoord");
  kaart.classList.toggle("answer", antwoordZichtbaar);
  vorige.disabled = vraagIndex === 0;
  volgende.disabled = vraagIndex === quizVragen.length - 1;
}

kaart.addEventListener("click", () => {
  antwoordZichtbaar = !antwoordZichtbaar;
  toonKaart();
});

function gaNaarVraag(index) {
  vraagIndex = index;
  antwoordZichtbaar = false;
  toonKaart();
  kaart.focus();
}

vorige.addEventListener("click", () => gaNaarVraag(vraagIndex - 1));
volgende.addEventListener("click", () => gaNaarVraag(vraagIndex + 1));
document.getElementById("terug").addEventListener("click", () => {
  quizScherm.hidden = true;
  onderwerpenScherm.hidden = false;
  const knop = Array.from(onderwerpenLijst.children).find((element) =>
    element.querySelector(".topic-title").textContent === onderwerp.titel);
  if (knop) knop.focus();
});
