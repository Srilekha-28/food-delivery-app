const ownerOrders = document.getElementById("ownerOrders");

const orders = JSON.parse(localStorage.getItem("orders")) || [];

document.getElementById("totalOrders").textContent =
orders.length;
const deliveredOrders =
orders.filter(
  order => order.status === "Delivered"
);

const pendingOrders =
orders.filter(
  order => order.status === "Placed"
);

document.getElementById(
  "deliveredOrders"
).textContent =
deliveredOrders.length;

document.getElementById(
  "pendingOrders"
).textContent =
pendingOrders.length;

const revenue = orders.reduce(
  (sum, order) => sum + order.total,
  0
);

document.getElementById("totalRevenue").textContent =
`₹${revenue}`;

orders.forEach(order => {

  const div = document.createElement("div");

  div.classList.add("card");

  div.innerHTML = `
    <h3>${order.id}</h3>
    <p>Total: ₹${order.total}</p>
    <p>Status: ${order.status}</p>

    <button onclick="updateStatus('${order.id}')">
      Mark Delivered
    </button>
  `;

  ownerOrders.appendChild(div);

});

function updateStatus(orderId){

  const orders =
  JSON.parse(localStorage.getItem("orders")) || [];

  const order =
  orders.find(o => o.id === orderId);

  if(order){

    order.status = "Delivered";

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    location.reload();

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

  <button onclick="editFood(${food.id})">
    Edit
  </button>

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
function editFood(id){

  const food =
  foods.find(f => f.id === id);

  const newName =
  prompt(
    "Enter new food name",
    food.name
  );

  const newPrice =
  prompt(
    "Enter new price",
    food.price
  );

  if(newName && newPrice){

    food.name = newName;
    food.price = Number(newPrice);

    localStorage.setItem(
      "foods",
      JSON.stringify(foods)
    );

    displayFoods();

  }

}