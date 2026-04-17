// SECTION SWITCH
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// THEME
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// GPA
function addSubject() {
  let div = document.createElement("div");
  div.innerHTML = `
    <input type="number" placeholder="Marks">
    <input type="number" placeholder="Credits">
  `;
  document.getElementById("subjects").appendChild(div);
}

function calculateGPA() {
  let rows = document.querySelectorAll("#subjects div");
  let total = 0, credits = 0;

  rows.forEach(r => {
    let m = r.children[0].value;
    let c = r.children[1].value;
    total += (m/25) * c;
    credits += Number(c);
  });

  let gpa = total / credits;
  document.getElementById("gpaResult").innerText = "GPA: " + gpa.toFixed(2);
}

// TIMER
let time = 1500, timer;

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    let m = Math.floor(time/60);
    let s = time%60;

    document.getElementById("time").innerText =
      `${m}:${s<10?"0":""}${s}`;

    time--;

    if (time < 0) {
      clearInterval(timer);
      alert("Great job! Take a break 😎");
    }
  },1000);
}

function resetTimer() {
  clearInterval(timer);
  time = 1500;
  timer = null;
  document.getElementById("time").innerText = "25:00";
}

// NOTES
function saveNotes() {
  let note = document.getElementById("noteBox").value;
  localStorage.setItem("notes", note);
  document.getElementById("saved").innerText = "Saved!";
}

window.onload = () => {
  let saved = localStorage.getItem("notes");
  if (saved) document.getElementById("noteBox").value = saved;
}

// PROGRESS TRACKER
function updateProgress() {
  let hours = document.getElementById("studyHours").value;
  let percent = Math.min((hours / 8) * 100, 100);

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    "Progress: " + percent.toFixed(0) + "%";
}