// ========================================
// FIREFLYMOTO - SHOPPING BASKET
// ========================================

const products = [
    {
        id: 1,
        name: "FireflyMoto Jet Tag",
        description: "Embroidered motorcycle-inspired key tag.",
        price: 5.00,
        image: "",
        category: "Keyrings"
    },
    {
        id: 2,
        name: "Rider Keyring",
        description: "A stylish accessory for your motorcycle keys.",
        price: 4.00,
        image: "",
        category: "Accessories"
    },
    {
        id: 3,
        name: "FireflyMoto Essentials",
        description: "Everyday essentials for motorcycle riders.",
        price: 9.99,
        image: "",
        category: "Accessories"
    }
];

// Load saved basket
let basket = JSON.parse(
    localStorage.getItem("fireflymoto_basket") || "[]"
);

// Save basket
function saveBasket() {
    localStorage.setItem(
        "fireflymoto_basket",
        JSON.stringify(basket)
    );
}

// Format prices
function formatPrice(price) {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(price);
}

// Add product to basket
function addToBasket(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existing = basket.find(
        item => item.id === productId
    );

    if (existing) {
        existing.quantity++;
    } else {
        basket.push({
            ...product,
            quantity: 1
        });
    }

    saveBasket();
    renderBasket();

    alert(product.name + " added to your basket!");
}

// Remove product
function removeFromBasket(productId) {
    basket = basket.filter(
        item => item.id !== productId
    );

    saveBasket();
    renderBasket();
}

// Change quantity
function changeQuantity(productId, amount) {
    const item = basket.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromBasket(productId);
        return;
    }

    saveBasket();
    renderBasket();
}

// Basket total
function getBasketTotal() {
    return basket.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// Number of items
function getBasketCount() {
    return basket.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// Display products
function renderProducts() {
    const container = document.getElementById(
        "product-list"
    );

    if (!container) return;

    container.innerHTML = products.map(product => `
        <article class="product-card">
            <div class="product-image">
                <span>${product.category}</span>
            </div>

            <div class="product-details">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <strong>${formatPrice(product.price)}</strong>

                <button
                    class="button"
                    onclick="addToBasket(${product.id})"
                >
                    Add to basket
                </button>
            </div>
        </article>
    `).join("");
}

// Display basket
function renderBasket() {
    const container = document.getElementById(
        "basket-items"
    );

    const count = document.getElementById(
        "basket-count"
    );

    const total = document.getElementById(
        "basket-total"
    );

    if (count) {
        count.textContent = getBasketCount();
    }

    if (total) {
        total.textContent = formatPrice(getBasketTotal());
    }

    if (!container) return;

    if (basket.length === 0) {
        container.innerHTML = `
            <p>Your basket is currently empty.</p>
        `;
        return;
    }

    container.innerHTML = basket.map(item => `
        <div class="basket-item">
            <div>
                <strong>${item.name}</strong>
                <p>${formatPrice(item.price)} each</p>
            </div>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">
                    −
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>
            </div>

            <strong>
                ${formatPrice(item.price * item.quantity)}
            </strong>

            <button
                onclick="removeFromBasket(${item.id})"
                aria-label="Remove ${item.name}"
            >
                Remove
            </button>
        </div>
    `).join("");
}

// Open and close basket
function toggleBasket() {
    const basketPanel = document.getElementById(
        "basket-panel"
    );

    if (basketPanel) {
        basketPanel.classList.toggle("basket-open");
    }
}

// Initialise shop
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderBasket();
});
