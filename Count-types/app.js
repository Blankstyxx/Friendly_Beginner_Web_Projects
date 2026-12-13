
const textInput = document.getElementById("infoType");
const countBtn = document.getElementById("countBtn");

const intOutput = document.getElementById("intOutput");
const strOutput = document.getElementById("strOutput");
const spaceOutput = document.getElementById("spaceOutput");
const symboleOutput = document.getElementById("symboleOutput");

function counting(text) {
  let letters = 0;
  let numbers = 0;
  let spaces = 0;
  let symbols = 0;

  for (const character of text) {
    if (/\p{L}/u.test(character)) {
      letters++;
    } else if (/\p{N}/u.test(character)) {
      numbers++;
    } else if (/\s/u.test(character)) {
      spaces++;
    } else {
      symbols++;
    }
  }

  return { letters, numbers, spaces, symbols };
}

function updateCounts() {
  const text = textInput.value;
  const result = counting(text);

  intOutput.textContent = `Numbers: ${result.numbers}`;
  strOutput.textContent = `Letters: ${result.letters}`;
  spaceOutput.textContent = `Spaces: ${result.spaces}`;
  symboleOutput.textContent = `Symbols: ${result.symbols}`;
}

countBtn.addEventListener("click", updateCounts);
textInput.addEventListener("input", updateCounts);
