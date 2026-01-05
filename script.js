// ==== FEST EVENTS DATA (EASY JS) ====
var events = [
  {
    id: 1,
    name: "Battle of Bands",
    date: "25 Jan 2026",
    time: "06:00 PM",
    venue: "Main Ground",
    type: "Cultural"
  },
  {
    id: 2,
    name: "Code Clash",
    date: "25 Jan 2026",
    time: "10:00 AM",
    venue: "CSE Lab Block",
    type: "Technical"
  },
  {
    id: 3,
    name: "Street Dance Showdown",
    date: "26 Jan 2026",
    time: "04:00 PM",
    venue: "Auditorium",
    type: "Cultural"
  },
  {
    id: 4,
    name: "Startup Pitch Arena",
    date: "26 Jan 2026",
    time: "11:00 AM",
    venue: "Seminar Hall",
    type: "Entrepreneurship"
  },
  {
    id: 5,
    name: "LAN Gaming Arena",
    date: "27 Jan 2026",
    time: "01:00 PM",
    venue: "IT Lab",
    type: "E-Sports"
  }
];

// ==== DOM ELEMENTS ====
var eventsGrid = document.getElementById("events-grid");
var eventCount = document.getElementById("event-count");
var eventSelect = document.getElementById("event-select");
var registerForm = document.getElementById("register-form");
var successText = document.getElementById("success-text");

var highlightName = document.getElementById("highlight-name");
var highlightDate = document.getElementById("highlight-date");

// Countdown
var daysEl = document.getElementById("days");
var hoursEl = document.getElementById("hours");
var minutesEl = document.getElementById("minutes");
var secondsEl = document.getElementById("seconds");

// Registration list
var regTableBody = document.getElementById("reg-table-body");
var regCount = document.getElementById("reg-count");

// ==== LOCALSTORAGE: load registrations ====
var registrationsString = localStorage.getItem("fest_registrations");
var registrations;
if (registrationsString) {
  registrations = JSON.parse(registrationsString);
} else {
  registrations = [];
}

// Save registrations to localStorage
function saveRegistrations() {
  localStorage.setItem("fest_registrations", JSON.stringify(registrations));
}

// ==== RENDER REGISTRATION TABLE ====
function renderRegistrationTable() {
  if (registrations.length === 0) {
    regTableBody.innerHTML =
      '<tr><td colspan="5" style="text-align:center; color:#a7a7c4; padding:0.4rem;">No registrations yet.</td></tr>';
    regCount.textContent = "0 registrations";
    return;
  }

  var html = "";
  for (var i = 0; i < registrations.length; i++) {
    var r = registrations[i];
    html =
      html +
      "<tr>" +
      "<td>" + (i + 1) + "</td>" +
      "<td>" + r.name + "</td>" +
      "<td>" + r.email + "</td>" +
      "<td>" + (r.department || "-") + "</td>" +
      "<td>" + r.eventName + "</td>" +
      "</tr>";
  }
  regTableBody.innerHTML = html;

  if (registrations.length === 1) {
    regCount.textContent = "1 registration";
  } else {
    regCount.textContent = registrations.length + " registrations";
  }
}

// ==== RENDER EVENTS ====
function renderEvents() {
  var html = "";
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    html =
      html +
      '<div class="event-card">' +
      "<h3>" + ev.name + "</h3>" +
      '<p class="event-meta">' + ev.date + " • " + ev.venue + "</p>" +
      '<span class="event-tag">' + ev.type + "</span>" +
      '<div class="event-footer">' +
      '<span class="event-time">' + ev.time + "</span>" +
      '<button class="event-btn" data-id="' + ev.id + '">Register</button>' +
      "</div>" +
      "</div>";
  }

  eventsGrid.innerHTML = html;
  eventCount.textContent = events.length + " events";

  var buttons = document.getElementsByClassName("event-btn");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].onclick = function () {
      var id = Number(this.getAttribute("data-id"));
      selectEventInForm(id);
      scrollToForm();
    };
  }
}

// ==== FILL EVENT SELECT ====
function fillEventSelect() {
  var html = '<option value="">Select an event</option>';
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    html = html + '<option value="' + ev.id + '">' + ev.name + "</option>";
  }
  eventSelect.innerHTML = html;
}

// ==== SELECT EVENT FROM CARD ====
function selectEventInForm(id) {
  eventSelect.value = String(id);
}

// ==== SCROLL TO FORM ====
function scrollToForm() {
  registerForm.scrollIntoView({ behavior: "smooth" });
}

// ==== COUNTDOWN (fest start date) ====
// Example: 25 January 2026, 09:00 AM
var countdownTarget = new Date("2026-01-25T09:00:00").getTime();

function updateCountdown() {
  var now = new Date().getTime();
  var diff = countdownTarget - now;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  var minutes = Math.floor((diff / (1000 * 60)) % 60);
  var seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

// ==== FORM SUBMIT ====
registerForm.onsubmit = function (e) {
  e.preventDefault();

  var name = document.getElementById("student-name").value.trim();
  var email = document.getElementById("student-email").value.trim();
  var dept = document.getElementById("department").value.trim();
  var selectedId = eventSelect.value;

  if (!name || !email || !selectedId) {
    alert("Please fill your name, email and select an event.");
    return;
  }

  var eventName = "";
  for (var i = 0; i < events.length; i++) {
    if (String(events[i].id) === String(selectedId)) {
      eventName = events[i].name;
      break;
    }
  }

  var newRegistration = {
    name: name,
    email: email,
    department: dept,
    eventId: selectedId,
    eventName: eventName
  };

  registrations.push(newRegistration);
  saveRegistrations();
  renderRegistrationTable();

  successText.style.display = "block";

  document.getElementById("student-name").value = "";
  document.getElementById("student-email").value = "";
  document.getElementById("department").value = "";
  eventSelect.value = "";

  setTimeout(function () {
    successText.style.display = "none";
  }, 4000);
};

// ==== HIGHLIGHT FIRST EVENT ====
if (events.length > 0) {
  highlightName.textContent = events[0].name;
  highlightDate.textContent = events[0].date + " • " + events[0].venue;
}

// ==== INITIAL CALLS ====
renderEvents();
fillEventSelect();
renderRegistrationTable();
updateCountdown();
setInterval(updateCountdown, 1000);
