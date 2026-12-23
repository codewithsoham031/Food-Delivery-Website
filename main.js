// =====================================
// HAMBURGER MENU
// =====================================

const hamburger = document.getElementById("hamburger");
const navlist = document.getElementById("navlist");

hamburger.addEventListener("click", function () {
    navlist.classList.toggle("active");

    const isOpen = navlist.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);

    hamburger.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".navlist a").forEach(function (link) {
    link.addEventListener("click", function () {
        navlist.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


// =====================================
// CART DATA
// =====================================

let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];

const cartValue = document.querySelector(".cart-value");
const cartIcon = document.querySelector(".cart-icon");


// =====================================
// CREATE CART POPUP
// =====================================

document.body.insertAdjacentHTML("beforeend", `
    <div class="cart-overlay" id="cartOverlay">

        <div class="cart-popup">

            <div class="cart-header">
                <h2>My Shopping Cart</h2>

                <button id="closeCart">
                    &times;
                </button>
            </div>

            <div id="cartItems"></div>

            <div class="cart-footer">

                <h3>
                    Total: <span id="cartTotal">0</span>
                </h3>

                <button id="checkoutBtn">
                    Proceed to Checkout
                </button>

            </div>

        </div>

    </div>
`);

const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// =====================================
// ADD TO CART
// =====================================

document.querySelectorAll(".food-card button").forEach(function (button) {

    button.addEventListener("click", function () {

        const foodCard = button.closest(".food-card");

        const foodName = foodCard.querySelector("h2").innerText;
        const foodPrice = foodCard.querySelector(".price").innerText;
        const foodImage = foodCard.querySelector("img").src;

        const existingProduct = cart.find(function (item) {
            return item.name === foodName;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: foodName,
                price: foodPrice,
                image: foodImage,
                quantity: 1
            });

        }

        saveCart();
        updateCart();

        button.innerText = "Added!";
        button.style.backgroundColor = "green";

        setTimeout(function () {
            button.innerText = "Add to Cart";
            button.style.backgroundColor = "#ffb900";
        }, 1000);

    });

});


// =====================================
// SAVE CART
// =====================================

function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
}


// =====================================
// UPDATE CART COUNT
// =====================================

function updateCart() {

    const totalItems = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    cartValue.innerText = totalItems;

}


// =====================================
// DISPLAY CART PRODUCTS
// =====================================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add some delicious food to continue.</p>
            </div>
        `;

        cartTotal.innerText = "0";
        return;

    }

    let totalAmount = 0;

    cart.forEach(function (item, index) {

        const price = parseFloat(
            item.price.replace(/[^0-9.]/g, "")
        );

        const subtotal = price * item.quantity;

        totalAmount += subtotal;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-details">

                    <h3>${item.name}</h3>

                    <p>${item.price}</p>

                    <div class="quantity-control">

                        <button class="decrease-btn" data-index="${index}">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button class="increase-btn" data-index="${index}">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-right">

                    <strong>${subtotal.toFixed(2)}</strong>

                    <button class="remove-btn" data-index="${index}">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });

    cartTotal.innerText = totalAmount.toFixed(2);

}


// =====================================
// OPEN CART
// =====================================

cartIcon.addEventListener("click", function (event) {

    event.preventDefault();

    displayCart();

    cartOverlay.classList.add("active");

});


// =====================================
// CLOSE CART
// =====================================

closeCart.addEventListener("click", function () {

    cartOverlay.classList.remove("active");

});

cartOverlay.addEventListener("click", function (event) {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        cartOverlay.classList.remove("active");
    }

});


// =====================================
// QUANTITY AND REMOVE BUTTONS
// =====================================

cartItems.addEventListener("click", function (event) {

    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("increase-btn")) {

        cart[index].quantity++;

    }

    else if (event.target.classList.contains("decrease-btn")) {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    else if (event.target.classList.contains("remove-btn")) {

        cart.splice(index, 1);

    }

    saveCart();
    updateCart();
    displayCart();

});


// =====================================
// CHECKOUT BUTTON
// =====================================

document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    alert("Your order is ready for checkout!");

});




updateCart();