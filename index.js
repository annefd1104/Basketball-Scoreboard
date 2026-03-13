let scoreHomeEl = document.getElementById("score-home");

let plus1HomeBtn = document.getElementById("plus-1-Home-Btn");

let plus2HomeBtn = document.getElementById("plus-2-Home-Btn");

let plus3HomeBtn = document.getElementById("plus-3-Home-Btn");

let scoreHome = 0;

function plus1Home() {
  scoreHome++;
  scoreHomeEl.textContent = scoreHome;
  console.log(scoreHomeEl);
}

function plus2Home() {
  scoreHome += 2;
  scoreHomeEl.textContent = scoreHome;
  console.log(scoreHomeEl);
}

function plus3Home() {
  scoreHome += 3;
  scoreHomeEl.textContent = scoreHome;
  console.log(scoreHomeEl);
}

let scoreAwayEl = document.getElementById("score-away");

let plus1AwayBtn = document.getElementById("plus-1-Away-Btn");

let plus2AwayBtn = document.getElementById("plus-2-Away-Btn");

let plus3AwayBtn = document.getElementById("plus-3-Away-Btn");

let scoreAway = 0;

function plus1Away() {
  scoreAway++;
  scoreAwayEl.textContent = scoreAway;
  console.log(scoreAwayEl);
}

function plus2Away() {
  scoreAway += 2;
  scoreAwayEl.textContent = scoreAway;
  console.log(scoreAwayEl);
}

function plus3Away() {
  scoreAway += 3;
  scoreAwayEl.textContent = scoreAway;
  console.log(scoreAwayEl);
}
