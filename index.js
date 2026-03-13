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

let scoreGuestEl = document.getElementById("score-guest");

let plus1GuestBtn = document.getElementById("plus-1-Guest-Btn");

let plus2GuestBtn = document.getElementById("plus-2-Guest-Btn");

let plus3GuestBtn = document.getElementById("plus-3-Guest-Btn");

let scoreGuest = 0;

function plus1Guest() {
  scoreGuest++;
  scoreGuestEl.textContent = scoreGuest;
  console.log(scoreGuestEl);
}

function plus2Guest() {
  scoreGuest += 2;
  scoreGuestEl.textContent = scoreGuest;
  console.log(scoreGuestEl);
}

function plus3Guest() {
  scoreGuest += 3;
  scoreGuestEl.textContent = scoreGuest;
  console.log(scoreGuestEl);
}
