const cart =
JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer =
document.getElementById("cartContainer");

const totalAmount =
document.getElementById("totalAmount");

function displayCart(){

if(cart.length === 0){

cartContainer.innerHTML = `
<div class="empty-state">
  <h2>🛒 Your Cart is Empty</h2>
  <p>Add some delicious food!</p>
</div>
`;

totalAmount.innerHTML = "";

return;

}

cartContainer.innerHTML =
cart.map(item => `

<div class="menu-card">

<h3>🍽️ ${item.name}</h3>

<p>₹${item.price}</p>

<p>Quantity: ${item.quantity}</p>

<button onclick="increaseQty(${item.id})">
+
</button>

<button onclick="decreaseQty(${item.id})">
-
</button>

<button onclick="removeItem(${item.id})">
Remove
</button>

</div>

`).join("");

const total =
cart.reduce(
(sum,item) =>
sum + (item.price * item.quantity),
0
);

totalAmount.innerHTML =
"Total: ₹" + total;

}

function increaseQty(id){

const item =
cart.find(i => i.id === id);

item.quantity++;

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();

}

function decreaseQty(id){

const item =
cart.find(i => i.id === id);

if(item.quantity > 1){

item.quantity--;

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();

}

function removeItem(id){

const updatedCart =
cart.filter(i => i.id !== id);

localStorage.setItem(
"cart",
JSON.stringify(updatedCart)
);

location.reload();

}

displayCart();
function placeOrder() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    alert("Please login first");
    return;
  }

  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
  id: "ORD" + Date.now(),
  userId: user.id,
  items: cart,
  total: cart.reduce(
  (sum, item) => sum + (item.price * item.quantity),
  0
),
  status: "Placed",
  date: new Date().toLocaleString()
};

  orders.push(newOrder);

  localStorage.setItem("orders", JSON.stringify(orders));

  // clear cart after order
  localStorage.removeItem("cart");

  alert("Order placed successfully!");
  window.location.href = "orders.html";
}

function goToPayment(){

  window.location.href =
  "payment.html";

}
