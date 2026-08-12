const searchBox = document.getElementById("search-box");
const categoryFilter = document.getElementById("category-filter");
const priceFilter = document.getElementById("price-filter");

const productsContainer = document.getElementById("container");
const products = document.querySelectorAll(".product");

const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");
const closeCartBtn = document.getElementById("close-cart");

const cartItemsContainer = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");

const clearCartBtn = document.getElementById("clear-cart-btn");
const checkoutBtn = document.getElementById("checkout-btn");

let cartProducts = [];

cartBtn.addEventListener("click", function () {
    cart.style.right = "0";
});


closeCartBtn.addEventListener("click", function () {
    cart.style.right = "-420px";
});


products.forEach(function (product) {

    const button = product.querySelector(".add-to-cart-btn");

    button.addEventListener("click", function () {
        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent;
        const price = parseFloat(priceText.replace("$", ""));
        const image = product.querySelector("img").src;

        const existingProduct = cartProducts.find(function (item) {
            return item.name === name;
        });

        if (existingProduct) existingProduct.quantity++;
        else {
            cartProducts.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }
        updateCart();
    });
});

function updateCart() {
    cartItemsContainer.innerHTML = "";

    if (cartProducts.length === 0) {

        cartItemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        cartCount.textContent = "0";
        totalItems.textContent = "0";
        totalPrice.textContent = "0.00";

        return;}

    let items = 0;
    let price = 0;

    cartProducts.forEach(function (item, index) 
    {
        items += item.quantity;
        price += item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button class="minus-btn" data-index="${index}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button class="plus-btn" data-index="${index}">
                        +
                    </button>

                    <button class="remove-btn" data-index="${index}">
                        Remove
                    </button>

                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartCount.textContent = items;
    totalItems.textContent = items;
    totalPrice.textContent = price.toFixed(2);

    addCartButtons();
}

function addCartButtons() 
{
    const plusButtons = document.querySelectorAll(".plus-btn");
    const minusButtons = document.querySelectorAll(".minus-btn");
    const removeButtons = document.querySelectorAll(".remove-btn");

    plusButtons.forEach(function (button) 
    {
        button.addEventListener("click", function () 
        {
            const index = button.dataset.index;
            cartProducts[index].quantity++;
            updateCart();
        });
    });

    minusButtons.forEach(function (button) 
    {
        button.addEventListener("click", function () 
        {
            const index = button.dataset.index;
            cartProducts[index].quantity--;
            if (cartProducts[index].quantity === 0)
            {
                cartProducts.splice(index, 1);
            }            
            updateCart();
        });
    });

    removeButtons.forEach(function (button) 
    {
        button.addEventListener("click", function () 
        {
            const index = button.dataset.index;
            cartProducts.splice(index, 1);
            updateCart();
        });
    });
}

function filterProducts() 
{
    const searchValue = searchBox.value.toLowerCase();
    const categoryValue = categoryFilter.value;
    const priceValue = priceFilter.value;

    products.forEach(function (product) 
    {
        const productName = product.querySelector("h3").textContent.toLowerCase();

        const productCategory = product.classList;

        const productPrice =parseFloat(product.querySelector("p").textContent.replace("$", ""));

        const matchesSearch =productName.includes(searchValue);

        const matchesCategory = categoryValue === "all" || productCategory.contains(categoryValue);

        let matchesPrice = true;

        if (priceValue === "lower than 50") matchesPrice = productPrice < 50;

        else if (priceValue === "50-to-100")
        {
            matchesPrice =productPrice >= 50 &&productPrice <= 100;
        }

        else if (priceValue === "higher than 100") 
        {
            matchesPrice = productPrice > 100;
        }

        if (matchesSearch && matchesCategory &&matchesPrice)   product.style.display = "block";
        else                                                   product.style.display = "none";
    });
}

searchBox.addEventListener("input", function () {
    filterProducts();
});

categoryFilter.addEventListener("change", function () {
    filterProducts();
});

priceFilter.addEventListener("change", function () {
    filterProducts();
});

clearCartBtn.addEventListener("click", function () {

    if (cartProducts.length === 0) {
        return;
    }

    cartProducts = [];
    updateCart();
});

checkoutBtn.addEventListener("click", function () {

    if (cartProducts.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    let total = 0;

    cartProducts.forEach(function (item) {
        total += item.price * item.quantity;
    });

    alert(
        "Order placed successfully!\n\n" +
        "Total Price: $" + total.toFixed(2)
    );

    cartProducts = [];
    updateCart();
});

updateCart();