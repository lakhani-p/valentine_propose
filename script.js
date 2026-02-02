const audio = document.getElementById("loveAudio");
const audioSection = document.getElementById("audioSection");
const questionSection = document.getElementById("questionSection");
const questionText = document.getElementById("questionText");

const questions = [
  "Do you know you make my days better? 💕",
  "Do you know I miss you more than I say? 🥺",
  "Do you know my heart already chose you? ❤️",
  "So tell me honestly...",
  "Will you be my Valentine? 🌹"
];

let index = 0;

function playAudio() {
  audio.play();
  audioSection.innerHTML = "<h2>Listening… 💖</h2>";

  audio.onended = () => {
    audioSection.classList.add("hidden");
    questionSection.classList.remove("hidden");
    showQuestion();
  };
}

function showQuestion() {
  questionText.innerText = questions[index];
}

function nextQuestion() {
  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    questionText.innerText = "YAYYYY!! 💘💘\nYou just made me the happiest 😭❤️";
    document.querySelector(".buttons").style.display = "none";
  }
}

// NO button mischief 😈
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * 80 + "%";
  noBtn.style.left = Math.random() * 80 + "%";
});
