// Проверка формы и вывод ошибок рядом с полями.
function initOrder() {
    const form = document.querySelector("#order-form");
    if (!form) return;
    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const tariff = document.querySelector("#tariff");
    const message = document.querySelector("#form-message");
    const summary = document.querySelector("#order-summary");
    const params = new URLSearchParams(location.search);
    let fromCart = params.get("cart") === "1" && cart.length > 0;
    products.filter(product => product.isAvailable).forEach(function (product) {
        const option = makeElement("option", "", product.title + " — " + formatPrice(product.price) + "/мес.");
        option.value = product.code;
        tariff.append(option);
    });
    const selected = params.get("tariff");
    if (products.some(product => product.code === selected && product.isAvailable)) tariff.value = selected;
    if (fromCart) {
        document.querySelector("#tariff-field").hidden = true;
        tariff.disabled = true;
        summary.hidden = false;
        summary.append(makeElement("h2", "", "Выбранные серверы"));
        cart.forEach(function (item) {
            const product = products.find(p => p.id === item.id);
            summary.append(makeElement("p", "", product.title + " × " + item.quantity));
        });
        summary.append(makeElement("p", "price", "Итого: " + formatPrice(cartTotal()) + " / мес."));
    }

    function getError(field) {
        const value = field.value.trim();
        if (field === name && value.length < 2) return "Введите имя (не менее двух символов).";
        if (field === email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Введите корректный email.";
        if (field === phone && (!/^\+?[\d\s()-]+$/.test(value) || value.replace(/\D/g, "").length < 10 || value.replace(/\D/g, "").length > 15)) {
            return "Введите телефон: от 10 до 15 цифр.";
        }
        if (field === tariff && !products.some(p => p.code === value && p.isAvailable)) return "Выберите тариф.";
        return "";
    }

    function validate(field) {
        const error = getError(field);
        document.querySelector("#" + field.id + "-error").textContent = error;
        field.classList.toggle("invalid", Boolean(error));
        if (error) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
        return !error;
    }

    const fields = [name, email, phone, tariff];
    fields.forEach(function (field) {
        field.addEventListener("input", function () {
            if (field.classList.contains("invalid")) validate(field);
            message.textContent = "";
        });
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const invalid = fields.filter(field => !field.disabled && !validate(field));
        if (invalid.length) {
            message.classList.remove("success-message");
            message.textContent = "Проверьте выделенные поля.";
            invalid[0].focus();
            return;
        }
        const orderName = name.value.trim();
        form.reset();
        if (fromCart) {
            clearCart();
            fromCart = false;
            tariff.disabled = false;
            document.querySelector("#tariff-field").hidden = false;
            summary.hidden = true;
            summary.replaceChildren();
        }
        message.classList.add("success-message");
        message.textContent = "Спасибо, " + orderName + "! Заявка подготовлена.";
    });
}

function initContact() {
    const form = document.querySelector("#contact-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        form.reset();
        document.querySelector("#contact-status").textContent = "Сообщение подготовлено.";
    });
}
