// ── Fortunes ──
const fortune1 = "Your cat will look very cuddly today.";
const fortune2 = "The weather will be nice tomorrow.";
const fortune3 = "Be cautious of your new neighbors.";
const fortune4 = "You will find a new hobby soon.";
const fortune5 = "It would be wise to avoid the color red today.";

const fortunes = [fortune1, fortune2, fortune3, fortune4, fortune5];

// ── Starfield ──
function createStars() {
  const container = document.getElementById("stars");
  for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      --d: ${(Math.random() * 4 + 2).toFixed(1)}s;
      --op: ${(Math.random() * 0.6 + 0.2).toFixed(2)};
      animation-delay: ${(Math.random() * 5).toFixed(1)}s;
    `;
    container.appendChild(star);
  }
}

// ── Fortune Logic ──
function revealFortune() {
  const randomNumber = Math.floor(Math.random() * 5) + 1;
  let selectedFortune;

  if (randomNumber === 1) {
    selectedFortune = fortune1;
  } else if (randomNumber === 2) {
    selectedFortune = fortune2;
  } else if (randomNumber === 3) {
    selectedFortune = fortune3;
  } else if (randomNumber === 4) {
    selectedFortune = fortune4;
  } else if (randomNumber === 5) {
    selectedFortune = fortune5;
  }

  console.log(selectedFortune);

  // Animate orb flash
  const orb = document.getElementById("orb");
  orb.classList.remove("reveal");
  void orb.offsetWidth; // reflow to restart animation
  orb.classList.add("reveal");

  // Show fortune card
  const card = document.getElementById("fortuneCard");
  const text = document.getElementById("fortuneText");

  card.classList.remove("visible");
  text.textContent = "";

  setTimeout(() => {
    text.textContent = `✦  ${selectedFortune}  ✦`;
    card.classList.add("visible");
  }, 350);
}

// ── Init ──
createStars();
document.getElementById("revealBtn").addEventListener("click", revealFortune);
document.getElementById("orb").addEventListener("click", revealFortune);
