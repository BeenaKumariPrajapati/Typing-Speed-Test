const textDisplay = document.getElementById("text-display");
const textInput = document.getElementById("text-input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const startBtn = document.getElementById("start-btn");

let startTime, interval;

startBtn.addEventListener("click", () => {
  textInput.value = "";
  textInput.disabled = false;
  textInput.focus();
  startTime = new Date();
  timeDisplay.textContent = "0";
  wpmDisplay.textContent = "0";
  accuracyDisplay.textContent = "0";
  startBtn.disabled = true;

  interval = setInterval(() => {
    const elapsed = Math.floor((new Date() - startTime) / 1000);
    timeDisplay.textContent = elapsed;
  }, 1000);
});

textInput.addEventListener("input", () => {
  const inputText = textInput.value;
  const targetText = textDisplay.textContent;

  if (inputText.length === targetText.length) {
    clearInterval(interval);
    textInput.disabled = true;
    startBtn.disabled = false;

    const elapsedTime = (new Date() - startTime) / 1000 / 60; // in minutes
    const wordCount = inputText.trim().split(/\s+/).length;
    const wpm = Math.round(wordCount / elapsedTime);

    let correctChars = 0;
    for (let i = 0; i < targetText.length; i++) {
      if (inputText[i] === targetText[i]) {
        correctChars++;
      }
    }
    const accuracy = Math.round((correctChars / targetText.length) * 100);

    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy;
  }
});
