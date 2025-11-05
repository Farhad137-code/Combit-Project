// ✅ Base API URL (Change only if backend runs on a different port)
const API_BASE = "http://localhost:5000/api";

// =============================
// 🔹 User Authentication Section
// =============================

// Register User
async function registerUser(event) {
  event.preventDefault();

  const name = document.getElementById("register-name").value;
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;
  const university = document.getElementById("register-university").value;
  const semester = document.getElementById("register-semester").value;

  const response = await fetch(`${API_BASE}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, university, semester }),
  });

  const data = await response.json();
  alert(data.message);
}

// Login User
async function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const response = await fetch(`${API_BASE}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (response.ok) {
    localStorage.setItem("token", data.token);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert(data.message || "Invalid credentials");
  }
}

// =============================
// 🔹 Study Group Management
// =============================

// Create Study Group
async function createGroup(event) {
  event.preventDefault();

  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first!");
    return;
  }

  const name = document.getElementById("group-name").value;
  const courseName = document.getElementById("course-name").value;
  const courseCode = document.getElementById("course-code").value;
  const description = document.getElementById("group-description").value;
  const studyTopics = document.getElementById("study-topics").value;
  const capacity = document.getElementById("group-capacity").value;
  const schedule = document.getElementById("meeting-schedule").value;
  const location = document.getElementById("meeting-location").value;
  const privacy = document.querySelector('input[name="privacy"]:checked').value;

  const response = await fetch(`${API_BASE}/groups/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name,
      courseName,
      courseCode,
      description,
      studyTopics,
      capacity,
      schedule,
      location,
      privacy,
    }),
  });

  const data = await response.json();
  alert(data.message);
}

// View All Groups
async function fetchGroups() {
  const response = await fetch(`${API_BASE}/groups`);
  const groups = await response.json();

  const container = document.getElementById("group-list");
  container.innerHTML = "";

  groups.forEach((group) => {
    const div = document.createElement("div");
    div.classList.add("group-card");
    div.innerHTML = `
      <h3>${group.name}</h3>
      <p><b>Course:</b> ${group.courseName} (${group.courseCode})</p>
      <p><b>Description:</b> ${group.description}</p>
      <p><b>Topics:</b> ${group.studyTopics}</p>
      <p><b>Capacity:</b> ${group.capacity}</p>
      <p><b>Schedule:</b> ${group.schedule}</p>
      <p><b>Location:</b> ${group.location}</p>
      <button onclick="joinGroup('${group._id}')">Join Group</button>
    `;
    container.appendChild(div);
  });
}

// Join Group
async function joinGroup(groupId) {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first!");
    return;
  }

  const response = await fetch(`${API_BASE}/groups/join/${groupId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  alert(data.message);
}

// =============================
// 🔹 Profile Management
// =============================

async function loadProfile() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first!");
    return;
  }

  const response = await fetch(`${API_BASE}/users/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const user = await response.json();

  document.getElementById("profile-name").innerText = user.name;
  document.getElementById("profile-email").innerText = user.email;
  document.getElementById("profile-university").innerText = user.university;
  document.getElementById("profile-semester").innerText = user.semester;
}

// Logout
function logout() {
  localStorage.removeItem("token");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}
