const flagImg  = document.getElementById("flag");
const inputEl  = document.getElementById("userinput");
const checkBtn = document.getElementById("checkBtn");
const nextBtn  = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreEl  = document.getElementById("score");

let countries = [];
let current = null;

let score = Number(localStorage.getItem("flagScore") || 0);
scoreEl.textContent = score;

const norm = s => (s || "").toString().toLowerCase().trim();

async function loadCountries() {
  const url = "https://restcountries.com/v3.1/all?fields=name,translations,flags,cca2";
  const res = await fetch(url);
  countries = await res.json();

  const savedCca2 = localStorage.getItem("currentCca2");
  const saved = countries.find(c => c.cca2 === savedCca2);
  if (saved) showFlag(saved); else showNewFlag();
}

function showNewFlag() {
  const c = countries[Math.floor(Math.random() * countries.length)];
  showFlag(c);
}

function showFlag(c) {
  current = c;
  localStorage.setItem("currentCca2", current?.cca2 || "");

  const svg = current?.flags?.svg;
  const png = current?.flags?.png;
  const cdn = current?.cca2 ? `https://flagcdn.com/w320/${current.cca2.toLowerCase()}.png` : "";

  flagImg.classList.remove("loaded");
  flagImg.onerror = () => { if (flagImg.src !== cdn && cdn) flagImg.src = cdn; };
  flagImg.onload  = () => flagImg.classList.add("loaded");
  flagImg.src     = svg || png || cdn;
  flagImg.alt     = "Country Flag";

  inputEl.value = "";
  inputEl.disabled = false;
  checkBtn.disabled = false;
  resultEl.textContent = "";
}

function checkAnswer() {
  const guess = norm(inputEl.value);
  if (!guess) return;

  const en = norm(current?.name?.common);
  const ar = norm(current?.translations?.ara?.common);

  if (guess === en || (ar && guess === ar)) {
    resultEl.textContent = "✅ Correct!";
    score++;
    scoreEl.textContent = score;
    localStorage.setItem("flagScore", String(score)); 
    inputEl.disabled = true;          
    checkBtn.disabled = true;
  } else {
    resultEl.textContent = "❌ Wrong! Try again.";
  }
}

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", showNewFlag);

loadCountries();
