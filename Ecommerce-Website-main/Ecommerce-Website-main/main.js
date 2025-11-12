
// toggle menu
var MenuItems = document.getElementById("menu-items");

MenuItems.style.maxHeight = "0px";

function menutoggle(){
    if(MenuItems.style.maxHeight == "0"){
        MenuItems.style.maxHeight = "200px";
    } else {
        MenuItems.style.maxHeight = "0px";
    }
}

// --- Shopping Cart Logic ---

document.addEventListener("DOMContentLoaded", () => {
    // This code runs when the page is fully loaded

    // Logic for product pages (like index.html)
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            const productBox = button.closest(".box-container");
            const productName = productBox.dataset.name;
            const productPrice = parseFloat(productBox.dataset.price);
            const productImage = productBox.dataset.image;

            const cartItem = {
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            };

            addToCart(cartItem);
            alert(`${productName} has been added to your cart!`);
        });
    });

    // Logic for the cart.html page
    if (window.location.pathname.endsWith("cart.html")) {
        displayCartItems();

        const clearCartButton = document.getElementById("clear-cart-btn");
        if (clearCartButton) {
            clearCartButton.addEventListener("click", () => {
                if (confirm("Are you sure you want to clear all items from your cart?")) {
                    localStorage.removeItem("shoppingCart");
                    displayCartItems(); // Refresh the cart display
                }
            });
        }
    }

    // Logic for the checkout.html page
    if (window.location.pathname.endsWith("checkout.html")) {
        displayCheckoutSummary();

        const checkoutForm = document.getElementById("checkout-form");
        if(checkoutForm) {
            checkoutForm.addEventListener("submit", (event) => {
                event.preventDefault();
                alert("Thank you for your order! (This is a demo site)");
                localStorage.removeItem("shoppingCart");
                window.location.href = "index.html";
            });
        }
    }
});

function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    // Check if item already exists
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(item);
    }
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
}

function displayCartItems() {
    const cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const container = document.getElementById("cart-items-container");
    const subtotalEl = document.getElementById("cart-subtotal");
    const taxEl = document.getElementById("cart-tax");
    const totalPriceEl = document.getElementById("cart-total-price");
    let subtotal = 0;

    container.innerHTML = ""; // Clear previous items
    if (cart.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `<td colspan="3"><p class="text-center my-3">Your cart is empty.</p></td>`;
        container.appendChild(emptyRow);
    } else {
        cart.forEach(item => {
            const itemRow = document.createElement("tr");
            itemRow.innerHTML = `
                <td>
                    <div class="cart-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <p>${item.name}</p>
                            <small>Price: Rs${item.price.toFixed(2)}</small>
                            <br>
                            <a href="#" class="remove-item" data-name="${item.name}">Remove</a>
                        </div>
                    </div>
                </td>
                <td><input type="number" class="quantity-input" value="${item.quantity}" min="1" data-name="${item.name}"></td>
                <td>Rs${(item.price * item.quantity).toFixed(2)}</td>
            `;
            container.appendChild(itemRow);
            subtotal += item.price * item.quantity;
        });
    }

    const tax = subtotal * 0.05;
    const totalPrice = subtotal + tax;

    if (subtotalEl) subtotalEl.textContent = `Rs${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `Rs${tax.toFixed(2)}`;
    if (totalPriceEl) totalPriceEl.textContent = `Rs${totalPrice.toFixed(2)}`;

    // Add event listeners to new "Remove" buttons
    addRemoveEventListeners();
    addQuantityEventListeners();
}

function addRemoveEventListeners() {
    const removeButtons = document.querySelectorAll(".remove-item");
    removeButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            const itemName = button.dataset.name;
            let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
            cart = cart.filter(item => item.name !== itemName);
            localStorage.setItem("shoppingCart", JSON.stringify(cart));
            displayCartItems(); // Refresh the cart display
        });
    });
}

function displayCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const container = document.getElementById("summary-items-container");
    const totalPriceEl = document.getElementById("summary-total-price");
    const itemCountEl = document.getElementById("summary-item-count");
    let totalPrice = 0;
    let totalItems = 0;

    container.innerHTML = ""; // Clear previous items

    if (cart.length > 0) {
        cart.forEach(item => {
            const itemElement = document.createElement("div");
            itemElement.classList.add("summary-item");
            itemElement.innerHTML = `
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}">
                    <span>${item.name} (x${item.quantity})</span>
                </div>
                <span>Rs${(item.price * item.quantity).toFixed(2)}</span>
            `;
            container.appendChild(itemElement);
            totalPrice += item.price * item.quantity;
            totalItems += item.quantity;
        });
    }
    totalPriceEl.textContent = `Rs${totalPrice.toFixed(2)}`;
    itemCountEl.textContent = totalItems;
}

function addQuantityEventListeners() {
    const quantityInputs = document.querySelectorAll(".quantity-input");
    quantityInputs.forEach(input => {
        input.addEventListener("change", () => {
            const itemName = input.dataset.name;
            const newQuantity = parseInt(input.value);
            let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

            const itemToUpdate = cart.find(item => item.name === itemName);
            if (itemToUpdate && newQuantity > 0) {
                itemToUpdate.quantity = newQuantity;
            }

            localStorage.setItem("shoppingCart", JSON.stringify(cart));
            displayCartItems(); // Refresh the cart display
        });
    });
}
