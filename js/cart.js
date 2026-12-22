// Корзина хранит только id тарифа и количество, а цены берутся из data.js.
const cartKey = "serverrent-cart-v4";
const promoKey = "serverrent-promo-v4";

function readStorage(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (error) { return null; }
}

let cart = readStorage(cartKey);
if (!Array.isArray(cart)) cart = [];
// Проверяем даже данные из localStorage.
cart = cart.filter(item => item && products.some(p => p.id === item.id && p.isAvailable)
    && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99);
let promoActive = readStorage(promoKey) === true;

function saveCart() {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
        localStorage.setItem(promoKey, JSON.stringify(promoActive));
    } catch (error) {
        // Если хранилище недоступно, корзина работает до перезагрузки.
    }
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = count;
    });
}

function addToCart(id) {
    const item = cart.find(item => item.id === id);
    if (item) item.quantity = Math.min(99, item.quantity + 1);
    else cart.push({ id: id, quantity: 1 });
    saveCart();
}

function cartSubtotal() {
    return cart.reduce(function (sum, item) {
        const product = products.find(product => product.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);
}

function cartDiscount() {
    return promoActive ? Math.round(cartSubtotal() * 0.1) : 0;
}

function cartTotal() {
    return cartSubtotal() - cartDiscount();
}

function clearCart() {
    cart = [];
    promoActive = false;
    saveCart();
}

function initCart() {
    const container = document.querySelector("#cart-list");
    if (!container) return;
    const status = document.querySelector("#cart-status");

    function render() {
        container.replaceChildren();
        cart.forEach(function (item) {
            const product = products.find(p => p.id === item.id);
            const row = makeElement("article", "cart-row");
            const info = makeElement("div");
            info.append(makeElement("h3", "", product.title),
                makeElement("p", "note", formatPrice(product.price) + " / мес."));
            const controls = makeElement("div", "cart-controls");
            const minus = makeElement("button", "secondary-button", "−");
            minus.type = "button";
            minus.setAttribute("aria-label", "Уменьшить количество: " + product.title);
            minus.disabled = item.quantity <= 1;
            const plus = makeElement("button", "secondary-button", "+");
            plus.type = "button";
            plus.setAttribute("aria-label", "Увеличить количество: " + product.title);
            plus.disabled = item.quantity >= 99;
            const remove = makeElement("button", "secondary-button", "Удалить");
            remove.type = "button";
            minus.addEventListener("click", function () {
                item.quantity--;
                saveCart();
                render();
            });
            plus.addEventListener("click", function () {
                item.quantity++;
                saveCart();
                render();
            });
            remove.addEventListener("click", function () {
                cart = cart.filter(entry => entry.id !== item.id);
                if (!cart.length) promoActive = false;
                saveCart();
                render();
                status.textContent = product.title + " удалён из корзины.";
            });
            controls.append(minus, makeElement("span", "", String(item.quantity)), plus, remove);
            row.append(productImage(product, "cart-image"), info, controls,
                makeElement("p", "price", formatPrice(product.price * item.quantity)));
            container.append(row);
        });
        document.querySelector("#cart-empty").hidden = cart.length > 0;
        document.querySelector("#cart-summary").hidden = cart.length === 0;
        document.querySelector("#cart-subtotal").textContent = "Без скидки: " + formatPrice(cartSubtotal());
        document.querySelector("#cart-discount").textContent = "Скидка: " + formatPrice(cartDiscount());
        document.querySelector("#cart-total").textContent = "Итого: " + formatPrice(cartTotal()) + " / мес.";
    }

    const promo = document.querySelector("#promo");
    const promoMessage = document.querySelector("#promo-message");
    if (promoActive) {
        promo.value = "SERVER10";
        promoMessage.textContent = "Скидка 10% применена.";
    }
    document.querySelector("#promo-form").addEventListener("submit", function (event) {
        event.preventDefault();
        promoActive = promo.value.trim().toUpperCase() === "SERVER10";
        promoMessage.textContent = promoActive ? "Скидка 10% применена." : "Промокод не найден.";
        saveCart();
        render();
    });
    document.querySelector("#clear-cart").addEventListener("click", function () {
        clearCart();
        promo.value = "";
        promoMessage.textContent = "";
        status.textContent = "Корзина очищена.";
        render();
    });
    render();
}
