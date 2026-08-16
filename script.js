// DOM Elements
const dobInput = document.getElementById("dob");
const calcBtn = document.getElementById("calcBtn");
const resetBtn = document.getElementById("resetBtn");
const errorMessage = document.getElementById("errorMessage");
const resultContainer = document.getElementById("result");

const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const dayOfWeekEl = document.getElementById("dayOfWeek");
const nextBirthdayEl = document.getElementById("nextBirthday");
const zodiacSignEl = document.getElementById("zodiacSign");

let timerInterval = null;

// Initialize: Set max date attribute to today
document.addEventListener("DOMContentLoaded", () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  dobInput.max = `${year}-${month}-${day}`;
});

// Event Listeners
calcBtn.addEventListener("click", calculateAge);
resetBtn.addEventListener("click", resetCalculator);

dobInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    calculateAge();
  }
});

function calculateAge() {
  const dobValue = dobInput.value;

  if (!dobValue) {
    showError("Oops! Please choose your birth date first 😊");
    return;
  }

  // Parse local YYYY-MM-DD to avoid UTC conversion shifts
  const [bYear, bMonth, bDay] = dobValue.split("-").map(Number);
  const birthDate = new Date(bYear, bMonth - 1, bDay, 0, 0, 0);
  const currentDate = new Date();

  if (birthDate > currentDate) {
    showError("Invalid date. Birth date cannot be in the future!");
    return;
  }

  clearError();
  resultContainer.classList.remove("hidden");

  // Start live ticking timer
  if (timerInterval) clearInterval(timerInterval);

  updateDisplay(birthDate);
  timerInterval = setInterval(() => {
    updateDisplay(birthDate);
  }, 1000);
}

function updateDisplay(birthDate) {
  const now = new Date();

  // 1. Calculate Exact Age Breakdown
  let y = now.getFullYear() - birthDate.getFullYear();
  let m = now.getMonth() - birthDate.getMonth();
  let d = now.getDate() - birthDate.getDate();
  let h = now.getHours() - birthDate.getHours();
  let min = now.getMinutes() - birthDate.getMinutes();
  let s = now.getSeconds() - birthDate.getSeconds();

  if (s < 0) {
    s += 60;
    min--;
  }
  if (min < 0) {
    min += 60;
    h--;
  }
  if (h < 0) {
    h += 24;
    d--;
  }
  if (d < 0) {
    const prevMonthDate = new Date(now.getFullYear(), now.getMonth(), 0);
    d += prevMonthDate.getDate();
    m--;
  }
  if (m < 0) {
    m += 12;
    y--;
  }

  yearsEl.textContent = y;
  monthsEl.textContent = m;
  daysEl.textContent = d;
  hoursEl.textContent = h;
  minutesEl.textContent = min;
  secondsEl.textContent = s;

  // 2. Extra Information (Day of Week, Next Birthday, Zodiac)
  dayOfWeekEl.textContent = getDayOfWeek(birthDate);
  nextBirthdayEl.textContent = getNextBirthday(birthDate, now);
  zodiacSignEl.textContent = getZodiacSign(birthDate.getDate(), birthDate.getMonth() + 1);
}

function getDayOfWeek(birthDate) {
  const days = ["Sunday ☀️", "Monday 🌙", "Tuesday 🔴", "Wednesday 🟢", "Thursday 🟡", "Friday 💖", "Saturday 🪐"];
  return days[birthDate.getDay()];
}

function getNextBirthday(birthDate, now) {
  const currentYear = now.getFullYear();
  let nextBday = new Date(currentYear, birthDate.getMonth(), birthDate.getDate(), 0, 0, 0);

  // If birthday has already occurred this year, target next year
  if (now > nextBday && (now.getMonth() !== birthDate.getMonth() || now.getDate() !== birthDate.getDate())) {
    nextBday.setFullYear(currentYear + 1);
  }

  // Today is birthday check
  if (now.getMonth() === birthDate.getMonth() && now.getDate() === birthDate.getDate()) {
    return "Today is your Birthday! 🎉🎂";
  }

  let diffTime = nextBday - now;
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let monthsLeft = Math.floor(diffDays / 30.4375);
  let daysLeft = Math.floor(diffDays % 30.4375);

  if (monthsLeft > 0) {
    return `${monthsLeft} Month${monthsLeft > 1 ? "s" : ""}, ${daysLeft} Day${daysLeft !== 1 ? "s" : ""}`;
  } else {
    return `${diffDays} Day${diffDays !== 1 ? "s" : ""}`;
  }
}

function getZodiacSign(day, month) {
  if (month === 1 && day <= 19) return "Capricorn ♑";
  if (month === 1 && day >= 20) return "Aquarius ♒";
  if (month === 2 && day <= 18) return "Aquarius ♒";
  if (month === 2 && day >= 19) return "Pisces ♓";
  if (month === 3 && day <= 20) return "Pisces ♓";
  if (month === 3 && day >= 21) return "Aries ♈";
  if (month === 4 && day <= 19) return "Aries ♈";
  if (month === 4 && day >= 20) return "Taurus ♉";
  if (month === 5 && day <= 20) return "Taurus ♉";
  if (month === 5 && day >= 21) return "Gemini ♊";
  if (month === 6 && day <= 20) return "Gemini ♊";
  if (month === 6 && day >= 21) return "Cancer ♋";
  if (month === 7 && day <= 22) return "Cancer ♋";
  if (month === 7 && day >= 23) return "Leo ♌";
  if (month === 8 && day <= 22) return "Leo ♌";
  if (month === 8 && day >= 23) return "Virgo ♍";
  if (month === 9 && day <= 22) return "Virgo ♍";
  if (month === 9 && day >= 23) return "Libra ♎";
  if (month === 10 && day <= 22) return "Libra ♎";
  if (month === 10 && day >= 23) return "Scorpio ♏";
  if (month === 11 && day <= 21) return "Scorpio ♏";
  if (month === 11 && day >= 22) return "Sagittarius ♐";
  if (month === 12 && day <= 21) return "Sagittarius ♐";
  return "Capricorn ♑";
}

function showError(msg) {
  if (timerInterval) clearInterval(timerInterval);
  resultContainer.classList.add("hidden");
  errorMessage.textContent = msg;
}

function clearError() {
  errorMessage.textContent = "";
}

function resetCalculator() {
  if (timerInterval) clearInterval(timerInterval);
  dobInput.value = "";
  clearError();
  resultContainer.classList.add("hidden");
}
