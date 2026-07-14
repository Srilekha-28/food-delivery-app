alert("DATA JS LOADED");

// USERS
if(!localStorage.getItem("users")){

const users = [

{
id:1,
name:"Admin",
email:"[admin@foodie.com](mailto:admin@foodie.com)",
password:"admin123",
role:"admin"
},

{
id:2,
name:"Pizza Palace Owner",
email:"[owner@pizzapalace.com](mailto:owner@pizzapalace.com)",
password:"owner123",
role:"owner"
},

{
id:3,
name:"Rahul Sharma",
email:"[rahul@gmail.com](mailto:rahul@gmail.com)",
password:"123456",
role:"customer"
},

{
id:4,
name:"Priya",
email:"[priya@gmail.com](mailto:priya@gmail.com)",
password:"123456",
role:"customer"
}

];

localStorage.setItem("users",JSON.stringify(users));

}

// ORDERS
if(!localStorage.getItem("orders")){
localStorage.setItem("orders",JSON.stringify([]));
}

// CART
if(!localStorage.getItem("cart")){
localStorage.setItem("cart",JSON.stringify([]));
}

// RESTAURANTS
if(!localStorage.getItem("restaurants")){

const restaurants = [

{
id:1,
name:"Pizza Palace",
cuisine:"Italian",
rating:4.8,
deliveryTime:"30 mins",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
ownerId:2
},

{
id:2,
name:"Burger Hub",
cuisine:"Fast Food",
rating:4.6,
deliveryTime:"25 mins",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
ownerId:3
},

{
id:3,
name:"Biryani House",
cuisine:"Indian",
rating:4.9,
deliveryTime:"35 mins",
image:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
ownerId:4
},

{
id:4,
name:"Spice Garden",
cuisine:"North Indian",
rating:4.7,
deliveryTime:"40 mins",
image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
ownerId:5
},

{
id:5,
name:"Chinese Wok",
cuisine:"Chinese",
rating:4.5,
deliveryTime:"30 mins",
image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
ownerId:6
},

{
id:6,
name:"Taco Fiesta",
cuisine:"Mexican",
rating:4.4,
deliveryTime:"28 mins",
image:"https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600",
ownerId:7
},

{
id:7,
name:"Sushi Point",
cuisine:"Japanese",
rating:4.8,
deliveryTime:"45 mins",
image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
ownerId:8
},

{
id:8,
name:"Andhra Kitchen",
cuisine:"South Indian",
rating:4.9,
deliveryTime:"35 mins",
image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
ownerId:9
},

{
id:9,
name:"Cafe Delight",
cuisine:"Cafe",
rating:4.6,
deliveryTime:"20 mins",
image:"https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600",
ownerId:10
},

{
id:10,
name:"Healthy Bowl",
cuisine:"Healthy Food",
rating:4.7,
deliveryTime:"25 mins",
image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
ownerId:11
}

];

localStorage.setItem("restaurants",JSON.stringify(restaurants));

}

// MENU ITEMS
if(!localStorage.getItem("menuItems")){

const menuItems = [

{id:1,restaurantId:1,name:"Margherita Pizza",price:299,description:"Classic cheese pizza"},
{id:2,restaurantId:1,name:"Farmhouse Pizza",price:399,description:"Loaded vegetables"},
{id:3,restaurantId:1,name:"Pepperoni Pizza",price:449,description:"Pepperoni toppings"},
{id:4,restaurantId:1,name:"Garlic Bread",price:149,description:"Garlic bread"},
{id:5,restaurantId:1,name:"Pasta Alfredo",price:249,description:"White sauce pasta"},

{id:6,restaurantId:2,name:"Chicken Burger",price:199,description:"Chicken burger"},
{id:7,restaurantId:2,name:"Veg Burger",price:149,description:"Veg burger"},
{id:8,restaurantId:2,name:"Cheese Burger",price:229,description:"Cheese burger"},
{id:9,restaurantId:2,name:"Fries",price:99,description:"French fries"},
{id:10,restaurantId:2,name:"Nuggets",price:149,description:"Chicken nuggets"},

{id:11,restaurantId:3,name:"Chicken Biryani",price:249,description:"Chicken biryani"},
{id:12,restaurantId:3,name:"Mutton Biryani",price:349,description:"Mutton biryani"},
{id:13,restaurantId:3,name:"Veg Biryani",price:199,description:"Veg biryani"},
{id:14,restaurantId:3,name:"Double Ka Meetha",price:99,description:"Hyderabadi dessert"},
{id:15,restaurantId:3,name:"Chicken Kebab",price:189,description:"Chicken kebab"},

{id:16,restaurantId:4,name:"Butter Chicken",price:299,description:"Butter chicken"},
{id:17,restaurantId:4,name:"Paneer Butter Masala",price:249,description:"Paneer curry"},
{id:18,restaurantId:4,name:"Naan",price:49,description:"Tandoori naan"},
{id:19,restaurantId:4,name:"Dal Tadka",price:179,description:"Dal tadka"},
{id:20,restaurantId:4,name:"Jeera Rice",price:149,description:"Jeera rice"},

{id:21,restaurantId:5,name:"Veg Noodles",price:199,description:"Veg noodles"},
{id:22,restaurantId:5,name:"Chicken Noodles",price:249,description:"Chicken noodles"},
{id:23,restaurantId:5,name:"Fried Rice",price:189,description:"Fried rice"},
{id:24,restaurantId:5,name:"Manchurian",price:219,description:"Manchurian"},
{id:25,restaurantId:5,name:"Spring Rolls",price:149,description:"Spring rolls"},

{id:26,restaurantId:6,name:"Chicken Taco",price:179,description:"Chicken taco"},
{id:27,restaurantId:6,name:"Veg Taco",price:149,description:"Veg taco"},
{id:28,restaurantId:6,name:"Nachos",price:199,description:"Nachos"},
{id:29,restaurantId:6,name:"Burrito",price:249,description:"Burrito"},
{id:30,restaurantId:6,name:"Quesadilla",price:229,description:"Quesadilla"},

{id:31,restaurantId:7,name:"Salmon Sushi",price:399,description:"Salmon sushi"},
{id:32,restaurantId:7,name:"Tuna Sushi",price:449,description:"Tuna sushi"},
{id:33,restaurantId:7,name:"California Roll",price:349,description:"California roll"},
{id:34,restaurantId:7,name:"Miso Soup",price:149,description:"Miso soup"},
{id:35,restaurantId:7,name:"Tempura",price:299,description:"Tempura"},

{id:36,restaurantId:8,name:"Andhra Chicken Curry",price:299,description:"Spicy curry"},
{id:37,restaurantId:8,name:"Pappu",price:149,description:"Andhra dal"},
{id:38,restaurantId:8,name:"Gongura Mutton",price:399,description:"Gongura mutton"},
{id:39,restaurantId:8,name:"Curd Rice",price:99,description:"Curd rice"},
{id:40,restaurantId:8,name:"Pulihora",price:129,description:"Tamarind rice"},

{id:41,restaurantId:9,name:"Cold Coffee",price:149,description:"Cold coffee"},
{id:42,restaurantId:9,name:"Cappuccino",price:129,description:"Coffee"},
{id:43,restaurantId:9,name:"Brownie",price:119,description:"Chocolate brownie"},
{id:44,restaurantId:9,name:"Sandwich",price:179,description:"Veg sandwich"},
{id:45,restaurantId:9,name:"Pasta",price:249,description:"Cafe pasta"},

{id:46,restaurantId:10,name:"Protein Bowl",price:299,description:"Protein rich bowl"},
{id:47,restaurantId:10,name:"Green Salad",price:199,description:"Healthy salad"},
{id:48,restaurantId:10,name:"Fruit Bowl",price:179,description:"Fresh fruits"},
{id:49,restaurantId:10,name:"Smoothie",price:149,description:"Fruit smoothie"},
{id:50,restaurantId:10,name:"Oats Bowl",price:169,description:"Healthy oats"}

];

localStorage.setItem("menuItems",JSON.stringify(menuItems));

}
