const restaurantId =
localStorage.getItem("selectedRestaurantId");

const restaurants =
JSON.parse(localStorage.getItem("restaurants")) || [];

const restaurant =
restaurants.find(r => r.id == restaurantId);

const restaurantInfo =
document.getElementById("restaurantInfo");

if(restaurant){

restaurantInfo.innerHTML = `

<div class="restaurant-header">

    <img
    src="${restaurant.image}"
    alt="${restaurant.name}"
    class="restaurant-banner">

    <h1>${restaurant.name}</h1>

    <p>${restaurant.cuisine}</p>

    <p>⭐ ${restaurant.rating}</p>

    <p>🚚 ${restaurant.deliveryTime}</p>

</div>

`;

}
const menuItems =
JSON.parse(localStorage.getItem("menuItems")) || [];
console.log(menuItems);
console.log("Menu Count:", menuItems.length);

const restaurantMenu =
menuItems.filter(item =>
item.restaurantId == restaurantId
);
const menuContainer =
document.getElementById("menuContainer");

menuContainer.innerHTML =
restaurantMenu.map(item => `

<div class="menu-card">

    <h3>${item.name}</h3>

    <p>${item.description}</p>

    <h4>₹${item.price}</h4>

    <button
    onclick="addToCart(${item.id})">
    Add To Cart
    </button>

</div>

`).join("");
function addToCart(menuId){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const menuItems =
JSON.parse(localStorage.getItem("menuItems")) || [];

const item =
menuItems.find(m => m.id === menuId);

const existing =
cart.find(c => c.id === menuId);

if(existing){

existing.quantity++;

}else{

cart.push({
...item,
quantity:1
});

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Item Added To Cart");

}