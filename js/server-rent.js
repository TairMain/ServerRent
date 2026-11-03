// Небольшой скрипт для страницы тарифа и учебной формы заявки.
const serverPlans = {
    basic: {
        name: "Базовый",
        price: "199 ₽",
        image: "images/server-basic.svg",
        description: "Подходит для небольшого сайта, учебной работы или первого проекта.",
        specs: ["Процессор: 1 ядро AMD Ryzen до 4,3 ГГц", "ОЗУ: 1 ГБ DDR4/DDR5", "Диск: 10 ГБ NVMe SSD", "Базы MySQL: 3 шт. (phpMyAdmin)"]
    },
    optimal: {
        name: "Оптимальный",
        price: "399 ₽",
        image: "images/server-optimal.svg",
        description: "Хороший вариант для нескольких сайтов и проектов со средней нагрузкой.",
        specs: ["Процессор: 2 виртуальных ядра AMD Ryzen", "ОЗУ: 4 ГБ DDR4/DDR5", "Диск: 30 ГБ NVMe SSD", "Базы MySQL: 5 шт. (phpMyAdmin)"]
    },
    boost: {
        name: "Буст",
        price: "799 ₽",
        image: "images/server-boost.svg",
        description: "Для проектов, которым нужно больше вычислительных ресурсов.",
        specs: ["Процессор: 4 виртуальных ядра AMD Ryzen", "ОЗУ: 8 ГБ DDR4/DDR5", "Диск: 60 ГБ NVMe SSD", "Базы MySQL: 10 шт. (phpMyAdmin)"]
    },
    professional: {
        name: "Профессиональный",
        price: "1 199 ₽",
        image: "images/server-professional.svg",
        description: "Для крупных сайтов и сервисов с постоянной нагрузкой.",
        specs: ["Процессор: 6 виртуальных ядер AMD Ryzen", "ОЗУ: 12 ГБ DDR4/DDR5", "Диск: 100 ГБ NVMe SSD", "Базы MySQL: 15 шт. (phpMyAdmin)"]
    },
    premium: {
        name: "Премиум",
        price: "1 699 ₽",
        image: "images/server-premium.svg",
        description: "Для нескольких больших проектов и работы с большим объёмом данных.",
        specs: ["Процессор: 8 виртуальных ядер AMD Ryzen", "ОЗУ: 16 ГБ DDR4/DDR5", "Диск: 160 ГБ NVMe SSD", "Базы MySQL: 20 шт. (phpMyAdmin)"]
    },
    ultra: {
        name: "Ультра",
        price: "2 799 ₽",
        image: "images/server-ultra.svg",
        description: "Максимальный из представленных тарифов для ресурсоёмких приложений.",
        specs: ["Процессор: 12 виртуальных ядер AMD Ryzen", "ОЗУ: 32 ГБ DDR4/DDR5", "Диск: 250 ГБ NVMe SSD", "Базы MySQL: 30 шт. (phpMyAdmin)"]
    }
};

function getSelectedPlan() {
    const query = new URLSearchParams(window.location.search);
    const key = query.get("tariff");
    return serverPlans[key] ? key : "optimal";
}

document.addEventListener("DOMContentLoaded", function () {
    const planKey = getSelectedPlan();
    const plan = serverPlans[planKey];

    // Заполняем страницу подробного описания тарифа.
    const productTitle = document.getElementById("product-title");
    if (productTitle) {
        productTitle.textContent = plan.name;
        document.title = plan.name + " — ServerRent";
        document.getElementById("product-description").textContent = plan.description;
        document.getElementById("product-price").innerHTML = plan.price + " <small>/мес.</small>";
        const image = document.getElementById("product-image");
        image.src = plan.image;
        image.alt = "Иллюстрация тарифа " + plan.name;
        const specsList = document.getElementById("product-specs");
        specsList.replaceChildren();
        plan.specs.forEach(function (spec) {
            const item = document.createElement("li");
            item.textContent = spec;
            specsList.appendChild(item);
        });
        const orderLink = document.getElementById("order-link");
        if (orderLink) {
            orderLink.setAttribute("data-tariff", planKey);
        }
    }

    // Выбираем тариф в форме, если пользователь перешёл в неё из каталога.
    const tariffSelect = document.getElementById("tariff");
    const selectedPlan = document.getElementById("selected-plan");
    if (tariffSelect) {
        if (new URLSearchParams(window.location.search).has("tariff")) {
            tariffSelect.value = planKey;
        }
        function updateSelectedPlan() {
            const chosen = serverPlans[tariffSelect.value] || serverPlans.optimal;
            if (selectedPlan) {
                selectedPlan.textContent = "Выбран тариф: " + chosen.name + " — " + chosen.price + "/мес.";
            }
        }
        tariffSelect.addEventListener("change", updateSelectedPlan);
        updateSelectedPlan();
    }

    // Показываем подтверждение после заполнения формы.
    const orderForm = document.getElementById("order-form");
    if (orderForm) {
        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const message = document.getElementById("form-message");
            message.textContent = "Заявка заполнена!";
            message.classList.remove("d-none");
        });
    }

    // Быстрая форма в модальном окне на главной, в каталоге и на странице тарифа.
    const orderModal = document.getElementById("orderModal");
    const quickOrderForm = document.getElementById("quick-order-form");
    const quickTariffSelect = document.getElementById("quick-tariff");
    const quickSelectedPlan = document.getElementById("quick-selected-plan");
    const quickMessage = document.getElementById("quick-form-message");

    function updateQuickSelectedPlan() {
        if (!quickTariffSelect || !quickSelectedPlan) return;
        const chosen = serverPlans[quickTariffSelect.value] || serverPlans.optimal;
        quickSelectedPlan.textContent = "Выбран тариф: " + chosen.name + " — " + chosen.price + "/мес.";
    }

    if (orderModal && quickTariffSelect) {
        orderModal.addEventListener("show.bs.modal", function (event) {
            const trigger = event.relatedTarget;
            const requestedTariff = trigger ? trigger.getAttribute("data-tariff") : null;
            const tariffFromPage = getSelectedPlan();
            quickTariffSelect.value = serverPlans[requestedTariff] ? requestedTariff : tariffFromPage;
            if (quickMessage) {
                quickMessage.textContent = "";
                quickMessage.classList.add("d-none");
            }
            updateQuickSelectedPlan();
        });

        quickTariffSelect.addEventListener("change", updateQuickSelectedPlan);
    }

    if (quickOrderForm) {
        quickOrderForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const chosen = serverPlans[quickTariffSelect.value] || serverPlans.optimal;
            quickMessage.textContent = "Заявка для тарифа «" + chosen.name + "» оформлена!";
            quickMessage.classList.remove("d-none");
        });
    }
});
