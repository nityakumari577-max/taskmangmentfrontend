const API_URL = "https://taskmanager-xzh4.onrender.com";
const token = localStorage.getItem("token");

// 🔐 Protect pages
if (window.location.pathname.endsWith("dashboard.html") && !token) {
  window.location.href = "login.html";
}

if (
  (window.location.pathname.endsWith("login.html") ||
   window.location.pathname.endsWith("signup.html")) &&
  token
) {
  window.location.href = "dashboard.html";
}

// 🔐 REGISTER
async function register() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    return alert("All fields required");
  }

  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    alert(data.msg || "Signup failed");
  }
}

// 🔐 LOGIN
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    alert("Login failed");
  }
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// 📋 GET TASKS
async function getTasks() {
  const res = await fetch(`${API_URL}/tasks`, {
    headers: { "Authorization": "Bearer " + token }
  });

  const tasks = await res.json();

  const list = document.getElementById("taskList");
  if (!list) return;

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'done' : ''}">
        ${task.title}
      </span>
      <div>
        <button onclick="toggleTask('${task._id}', ${task.completed})">✔</button>
        <button onclick="deleteTask('${task._id}')">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// ➕ ADD TASK
async function addTask() {
  const title = document.getElementById("taskTitle").value;

  await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ title })
  });

  getTasks();
}

// ❌ DELETE TASK
async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  getTasks();
}

// ✔ TOGGLE TASK
async function toggleTask(id, completed) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ completed: !completed })
  });

  getTasks();
}

// 🔄 Load tasks on dashboard
if (window.location.pathname.endsWith("dashboard.html")) {
  getTasks();
}const API_URL = "https://taskmanager-xzh4.onrender.com/api/login";
const token = localStorage.getItem("token");

// 🔐 Protect pages
if (window.location.pathname.endsWith("dashboard.html") && !token) {
  window.location.href = "login.html";
}

if (
  (window.location.pathname.endsWith("login.html") ||
   window.location.pathname.endsWith("signup.html")) &&
  token
) {
  window.location.href = "dashboard.html";
}

// 🔐 REGISTER
async function register() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    return alert("All fields required");
  }

  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    alert(data.msg || "Signup failed");
  }
}

// 🔐 LOGIN
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    alert("Login failed");
  }
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// 📋 GET TASKS
async function getTasks() {
  const res = await fetch(`${API_URL}/tasks`, {
    headers: { "Authorization": "Bearer " + token }
  });

  const tasks = await res.json();

  const list = document.getElementById("taskList");
  if (!list) return;

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'done' : ''}">
        ${task.title}
      </span>
      <div>
        <button onclick="toggleTask('${task._id}', ${task.completed})">✔</button>
        <button onclick="deleteTask('${task._id}')">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// ➕ ADD TASK
async function addTask() {
  const title = document.getElementById("taskTitle").value;

  await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ title })
  });

  getTasks();
}

// ❌ DELETE TASK
async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  getTasks();
}

// ✔ TOGGLE TASK
async function toggleTask(id, completed) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ completed: !completed })
  });

  getTasks();
}

// 🔄 Load tasks on dashboard
if (window.location.pathname.endsWith("dashboard.html")) {
  getTasks();
}