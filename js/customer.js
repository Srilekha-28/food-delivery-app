const restaurants =
JSON.parse(localStorage.getItem("restaurants")) || [];
const container =
document.getElementById("restaurantContainer");
console.log(container);
function displayRestaurants(data){

    container.innerHTML = data.map(r => `

    <div
class="restaurant-card"
onclick="openRestaurant(${r.id})">
        <img src="${r.image}" alt="${r.name}">
        <div class="restaurant-content">
            <h3>${r.name}</h3>
            <p>${r.cuisine}</p>
            <p>⭐ ${r.rating}</p>
            <p>🚚 ${r.deliveryTime}</p>
        </div>
    </div>

    `).join("");

}

displayRestaurants(restaurants);

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const value =
    searchInput.value.toLowerCase();

    const filtered =
    restaurants.filter(restaurant =>

        restaurant.name
        .toLowerCase()
        .includes(value)

        ||

        restaurant.cuisine
        .toLowerCase()
        .includes(value)

    );

    displayRestaurants(filtered);

});
function openRestaurant(id){

    localStorage.setItem(
        "selectedRestaurantId",
        id
    );

    window.location.href =
    "restaurant.html";

}