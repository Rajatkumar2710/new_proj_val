// Elements
const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");

const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope → Open Letter
envelopeContainer.addEventListener("click", () => {
  envelopeContainer.style.display = "none";
  letterContainer.style.display = "flex";

  setTimeout(() => {
    document.querySelector(".letter-window").classList.add("open");
  }, 50);
});

// YES button grow logic
let yesScale = 1;

noBtn.addEventListener("click", () => {
  yesScale += 0.3;

  yesBtn.style.transform = `scale(${yesScale})`;
});

// YES clicked
yesBtn.addEventListener("click", () => {
  title.textContent = "Yippeeee! 💖";

  catImg.src = "cat_dance.gif";

  document.querySelector(".letter-window").classList.add("final");

  buttons.style.display = "none";

  finalText.style.display = "block";
});
