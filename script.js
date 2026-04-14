let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const usersco = document.querySelector("#user-score");
const compsco = document.querySelector("#computer-score");

const drawmatch = () => {
  msg.innerText = "Draw match! play again";
  msg.style.background = "black";
};

const showwinner = (userwin, userchoice, compchoice) => {
  if (userwin) {
    userscore++;
    usersco.innerText = userscore;
    msg.innerText = `You win your ${userchoice} beats ${compchoice}`;
    msg.style.background = "green";
  } else {
    computerscore++;
    compsco.innerText = computerscore;
    msg.innerText = `You lost ${compchoice} Beats Your ${userchoice} try again`;
    msg.style.background = "red";
  }
};

const gencomp = () => {
  let options = ["rock", "paper", "scissors"];
  let idx = Math.floor(Math.random() * 3);
  return options[idx];
};

const gameplay = (userchoice) => {
  let compchoice = gencomp();

  if (userchoice === compchoice) {
    drawmatch();
    return;
  } 
    let userwin = true;

  if (userchoice === "rock") {
    userwin = compchoice === "paper" ? false : true;
  } else if (userchoice === "paper") {
    userwin = compchoice === "scissors" ? false : true;
  } else {
    userwin = compchoice === "rock" ? false : true;
  }
  showwinner(userwin, userchoice, compchoice);
};

choices.forEach((box) => {
  box.addEventListener("click", () => {
    const userchoice = box.getAttribute("id");
    gameplay(userchoice);
  });
});


