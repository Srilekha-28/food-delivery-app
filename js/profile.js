const user = JSON.parse(localStorage.getItem("currentUser"));
const orders = JSON.parse(localStorage.getItem("orders")) || [];

const profileContainer = document.getElementById("profileContainer");

if (!user) {
  profileContainer.innerHTML = "<h3>Please login first</h3>";
} else {
  const userOrders = orders.filter(
    order => order.userId === user.id
  );

  profileContainer.innerHTML = `
    <div class="profile-card">
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Role:</strong> ${user.role}</p>
      <p><strong>Total Orders:</strong> ${userOrders.length}</p>

      <button onclick="logout()">Logout</button>
    </div>
  `;
}

function logout() {
  localStorage.removeItem("currentUser");
  alert("Logged out successfully");
  window.location.href = "login.html";
}