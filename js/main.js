// Общая инициализация страниц и мобильное меню.
document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

function toggleMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
}
if (menu && nav) {
    menu.addEventListener("click", function () {
        toggleMenu(menu.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            toggleMenu(false);
            menu.focus();
        }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function () {
        toggleMenu(false);
    });
}

updateCartCount();
initPopular();
initCatalog();
initProductPage();
initCart();
initOrder();
initContact();
