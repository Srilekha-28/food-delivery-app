const users =
JSON.parse(localStorage.getItem("users")) || [];

const restaurants =
JSON.parse(localStorage.getItem("restaurants")) || [];

const orders =
JSON.parse(localStorage.getItem("orders")) || [];

// Dashboard Statistics

document.getElementById("totalUsers").textContent =
users.length;

document.getElementById("totalRestaurants").textContent =
restaurants.length;

document.getElementById("totalOrders").textContent =
orders.length;

const revenue =
orders.reduce(
  (sum, order) => sum + (order.total || 0),
  0
);

document.getElementById("totalRevenue").textContent =
`₹${revenue}`;


// ======================
// Display Users
// ======================

const usersContainer =
document.getElementById("usersContainer");

if (usersContainer) {

  users.forEach(user => {

    const div =
    document.createElement("div");

    div.classList.add("user-card");

    div.innerHTML = `
      <h3>${user.name}</h3>
      <p>${user.email}</p>
      <p><b>Role:</b> ${user.role}</p>

      <button onclick="deleteUser('${user.id}')">
        Delete User
      </button>
    `;

    usersContainer.appendChild(div);

  });

}


// ======================
// Display Orders
// ======================

const ordersContainer =
document.getElementById("ordersContainer");

if (ordersContainer) {

  orders.forEach(order => {

    const div =
    document.createElement("div");

    div.classList.add("order-card");

    div.innerHTML = `
      <h3>${order.id}</h3>

      <p><b>Total:</b> ₹${order.total || 0}</p>

      <p><b>Status:</b> ${order.status}</p>

      <p><b>User ID:</b> ${order.userId || "N/A"}</p>

      <button onclick="deleteOrder('${order.id}')">
        Delete Order
      </button>
    `;

    ordersContainer.appendChild(div);

  });

}


// ======================
// Delete Order
// ======================

function deleteOrder(orderId){

  const updatedOrders =
  orders.filter(
    order => order.id !== orderId
  );

  localStorage.setItem(
    "orders",
    JSON.stringify(updatedOrders)
  );

  location.reload();
}


// ======================
// Delete User
// ======================

function deleteUser(userId){

  const updatedUsers =
  users.filter(
    user => user.id !== userId
  );

  localStorage.setItem(
    "users",
    JSON.stringify(updatedUsers)
  );

  location.reload();
}