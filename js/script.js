document.addEventListener("DOMContentLoaded", function () {
    const tariffSelect = document.getElementById("tariff");
    const orderForm = document.getElementById("order-form");
    const formMessage = document.getElementById("form-message");

    const params = new URLSearchParams(window.location.search);
    const selectedTariff = params.get("tariff");

    if (tariffSelect && selectedTariff) {
        tariffSelect.value = selectedTariff;
    }

    if (orderForm) {
        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (formMessage) {
                formMessage.textContent = "Заявка отправленна.";
            }
        });
    }
});
