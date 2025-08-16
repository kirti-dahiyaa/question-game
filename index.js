const questions = [
  "Will AI take my job by 2030? 🤖",
  "Would you hire me if I was a cat? 🐱",
  "Can we start a secret cookie club? 🍪🤫",
  "Do clouds taste like cotton candy? ☁️🍬",
  "Would you ban chocolate forever? 🍫🚫"
];

const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const question = document.getElementById("question");
const progress = document.getElementById("progress");

let index = 0;

// No button runs away
if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const x = Math.floor(Math.random() * (window.innerWidth - 100));
    const y = Math.floor(Math.random() * (window.innerHeight - 50));
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });
}

// Yes button → next question
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    index++;
    if (index < questions.length) {
      question.innerText = questions[index];
      progress.innerText = `Question ${index + 1}/${questions.length}`;
    } else {
      // End screen
      document.body.innerHTML = `
        <h1 style="color:#ff4d94; text-align:center;">Awww 🥰 You survived the Yes-No Game!</h1>
        <p style="text-align:center; font-size:20px;">Thanks for playing 💖</p>
        <button onclick="window.location.href='index.html'" style="margin-top:20px; padding:10px 20px; border:none; border-radius:10px; background:#ff4d94; color:white; font-size:18px;">Play Again 🔄</button>
      `;
    }
  });
}
