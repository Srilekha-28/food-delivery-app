const cart =
JSON.parse(localStorage.getItem("cart")) || [];

const total =
cart.reduce(
  (sum, item) =>
  sum + item.price * item.quantity,
  0
);

document.getElementById(
  "paymentAmount"
).textContent =
`Total: ₹${total}`;

function payNow(){

  const method =
  document.querySelector(
    'input[name="payment"]:checked'
  ).value;

  localStorage.setItem(
    "paymentMethod",
    method
  );

  const cart =
  JSON.parse(localStorage.getItem("cart")) || [];

  const user =
  JSON.parse(localStorage.getItem("currentUser"));

  const orders =
  JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {

    id: "ORD" + Date.now(),

    userId: user.id,

    items: cart,

    total: cart.reduce(
      (sum, item) =>
      sum + (item.price * item.quantity),
      0
    ),

    paymentMethod: method,

    status: "Placed",

    date: new Date().toLocaleString()

  };

  orders.push(newOrder);

  localStorage.setItem(
    "orders",
    JSON.stringify(orders)
  );

  localStorage.removeItem("cart");

  alert(
    `Payment Successful via ${method}`
  );

  window.location.href =
  "orders.html";

}