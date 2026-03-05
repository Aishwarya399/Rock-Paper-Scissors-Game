let userScoreDisplay = document.getElementById("userscore");
let pcScoreDisplay = document.getElementById("pcscore");
let scoreBoard = document.querySelector(".scoreboard");
let pc_Element = document.querySelector(".pc-picked");
let you_Element = document.querySelector(".you-picked");
let icons = document.querySelector(".icons");
let win_Modal = document.getElementById("win-modal");
let result_Text = document.getElementById("resultText");
let sub_Text = document.querySelector("#subText");
let hurray_screen = document.querySelector("#hurray-screen");
let rulespopup = document.querySelector(".rulespopup");
let btn_play = document.querySelectorAll(".play");
let btn_rule = document.querySelector(".btn-rule");
let btn_next = document.querySelector(".btn-next");
let btn_close = document.querySelector(".btn-close");

let userScore = parseInt(localStorage.getItem("userScore")) || 0;
let pcScore = parseInt(localStorage.getItem("pcScore")) || 0;

updateScoreUI();

function playGame(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const pc_Choice = choices[Math.floor(Math.random() * choices.length)];
  icons.style.display = "none";
  win_Modal.style.display = "flex";

  pc_Element.querySelector("img").src = `./images/${pc_Choice}_img.png`;
  you_Element.querySelector("img").src = `./images/${userChoice}_img.png`;

  you_Element.className = "option you-picked";
  pc_Element.className = "option pc-picked";
  you_Element.classList.add(userChoice);
  pc_Element.classList.add(pc_Choice);

  if (userChoice === pc_Choice) {
    result_Text.innerText = "TIE UP";
    btn_play.innerText = "REPLAY";
  } else if (
    (userChoice === "rock" && pc_Choice === "scissors") ||
    (userChoice === "paper" && pc_Choice === "rock") ||
    (userChoice === "scissors" && pc_Choice === "paper")
  ) {
    userScore++;
    localStorage.setItem("userScore", userScore);
    result_Text.innerText = "YOU WIN";
    sub_Text.innerHTML = "AGAINST PC";
    btn_next.classList.remove("hidden");
    btn_rule.style.right = "150px";
    you_Element.classList.add("shadows");
  } else {
    pcScore++;
    localStorage.setItem("pcScore", pcScore);
    result_Text.innerText = "YOU LOST";
    sub_Text.innerHTML = "AGAINST PC";
    pc_Element.classList.add("shadows");
  }
  updateScoreUI();
}

function updateScoreUI() {
  userScoreDisplay.textContent = userScore;
  pcScoreDisplay.textContent = pcScore;
}

function showHurrray() {
  hurray_screen.style.display = "flex";
  scoreBoard.style.display = "none";
  win_Modal.style.display = "none";
  btn_next.classList.add("hidden");
  btn_rule.style.right = "25px";
}

btn_rule.addEventListener("click", () => {
  rulespopup.classList.remove("hidden");
});

btn_close.addEventListener("click", () => {
  rulespopup.classList.add("hidden");
});

btn_next.addEventListener("click", () => {
  showHurrray();
});

function playAgain() {
  win_Modal.style.display = "none";
  hurray_screen.style.display = "none";
  icons.style.display = "flex";
  scoreBoard.style.display = "flex";
}
btn_play.forEach((btn) => {
  btn.addEventListener("click", () => {
    playAgain();
  });
});
