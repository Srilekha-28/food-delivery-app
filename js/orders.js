const container = document.getElementById("ordersContainer");

const user = JSON.parse(localStorage.getItem("currentUser"));
const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (!user) {
  container.innerHTML = "<h3>Please login to view orders</h3>";
} else {
  const myOrders = orders.filter(order => order.userId === user.id);

 if (myOrders.length === 0) {
  container.innerHTML = `
    <div class="empty-state">
      <h2>📦 No Orders Yet</h2>
      <p>Start ordering delicious food!</p>
    </div>
  `;
}else {
    myOrders.forEach(order => {
     const div = document.createElement("div");

div.classList.add("order-card");

if(order.status === "Placed"){
    div.classList.add("pending");
}

      div.innerHTML = `
        <h3>Order ID: ${order.id}</h3>
        <p><b>Date:</b> ${order.date}</p>
        <p>
Status:
<span class="${
order.status === "Delivered"
? "delivered"
: "placed"
}">
${order.status}
</span>
</p>
        <p><b>Total:</b> ₹${order.total}</p>
        <p><b>Payment:</b> ${order.paymentMethod || "N/A"}</p>

        <details>
          <summary>View Items</summary>
          <ul>
            ${order.items.map(i => `<li>${i.name} x ${i.quantity}</li>`).join("")}
          </ul>
        </details>
      `;

      container.appendChild(div);
    });
  }
}
const foodForm =
document.getElementById("foodForm");

const menuItems =
document.getElementById("menuItems");

let foods =
JSON.parse(localStorage.getItem("foods")) || [];

displayFoods();

foodForm.addEventListener(
"submit",
function(e){

  e.preventDefault();

  const food = {

    id: Date.now(),

    name:
    document.getElementById("foodName").value,

    price:
    Number(
      document.getElementById("foodPrice").value
    )

  };

  foods.push(food);

  localStorage.setItem(
    "foods",
    JSON.stringify(foods)
  );

  displayFoods();

  foodForm.reset();

});

function displayFoods(){

  menuItems.innerHTML = "";

  foods.forEach(food => {

    const div =
    document.createElement("div");

    div.classList.add("card");

    div.innerHTML = `
      <h3>${food.name}</h3>
      <p>₹${food.price}</p>

      <button onclick="deleteFood(${food.id})">
        Delete
      </button>
    `;

    menuItems.appendChild(div);

  });

}

function deleteFood(id){

  foods =
  foods.filter(food => food.id !== id);

  localStorage.setItem(
    "foods",
    JSON.stringify(foods)
  );

  displayFoods();

}

