// LOADER
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if(loader){
        loader.style.display = "none";
    }
});

// USER NAME
const user = localStorage.getItem("user");
if(user){
    const name = document.getElementById("userName");
    if(name){
        name.innerText = "👤 " + user;
    }
}

// NAVIGATION
function go(page){
    window.location.href = page;
}

// ITEMS (Cold Drink REMOVED)
const items = [
    {name:"Samosa", price:20, img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/samosa-recipe.jpg"},
    {name:"Burger", price:80, img:"https://upload.wikimedia.org/wikipedia/commons/4/4d/Cheeseburger.jpg"},
    {name:"Pizza", price:120, img:"https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg"},
    {name:"Noodles", price:90, img:"https://images.unsplash.com/photo-1585032226651-759b368d7246"},
    {name:"Cold Coffee", price:70, img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DISPLAY MENU
function displayMenu(){
    const menu = document.getElementById("menuItems");
    if(!menu) return;

    menu.innerHTML = "";

    items.forEach((item,i)=>{
        menu.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="add(${i})">Add to Cart</button>
        </div>`;
    });
}
displayMenu();

// ADD TO CART (FIXED)
function add(i){
    cart.push(items[i]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart!");
}

// DISPLAY CART (FIXED TOTAL ISSUE)
function displayCart(){
    const cartDiv = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");

    if(!cartDiv || !totalEl) return;

    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;

        cartDiv.innerHTML += `
        <div class="cart-item">
            ${item.name} - ₹${item.price}
        </div>`;
    });

    totalEl.innerText = total;
}
displayCart();

// PLACE ORDER (FIXED)
function placeOrder(){
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    alert("✅ Order Confirmed! Thank you for ordering 😊");

    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

// LOGOUT
function logout(){
    localStorage.removeItem("user");
    window.location.href="login.html";
}