// Мобильное меню, фильтр и формы.
document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");

function toggleMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
}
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

// Отбор тарифов по минимальному объёму памяти.
const filter = document.getElementById("ram-filter");
if (filter) {
    filter.addEventListener("change", function () {
        let count = 0;
        document.querySelectorAll(".tariff[data-ram]").forEach(function (card) {
            card.hidden = Number(card.dataset.ram) < Number(filter.value);
            if (!card.hidden) count++;
        });
        document.getElementById("filter-count").textContent = "Найдено тарифов: " + count;
    });
}

// При переходе из каталога сразу выбирается нужный тариф.
const tariff = document.getElementById("tariff");
const selected = new URLSearchParams(location.search).get("tariff");
if (tariff && Array.from(tariff.options).some(option => option.value === selected)) {
    tariff.value = selected;
}

// Формы проверяются браузером, без отправки данных в сеть.
const orderForm = document.getElementById("order-form");
if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();
        document.getElementById("form-message").textContent = "Заявка заполнена.";
    });
}
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        document.getElementById("contact-status").textContent = "Сообщение заполнено.";
    });
}
