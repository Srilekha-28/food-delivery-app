// =====================
// AUTH.JS (CLEAN VERSION)
// =====================

// INIT USERS STORAGE (SAFE)
if (!localStorage.getItem("users")) {
  localStorage.setItem("users", JSON.stringify([]));
}

// =====================
// LOGIN
// =====================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      showToast("❌ Invalid Credentials");
      return;
    }

    // Save current session
    localStorage.setItem("currentUser", JSON.stringify(user));

    console.log("Logged in user:", user);

    // Role-based redirect
   if (user.role === "owner") {
  window.location.href = "owner-dashboard.html";
}
else if (user.role === "customer") {
  window.location.href = "index.html";
}
else {
  alert("Invalid role detected!");
  console.log("Role error:", user.role);
}
  });
}

// =====================
// REGISTER
// =====================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("Email already registered");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

showToast("✅ Registration Successful");

    window.location.href = "login.html";
  });
}