// Из массива тарифов создаём карточки, ссылки и кнопки.
function productActions(product, status) {
    const actions = makeElement("div", "tariff-footer");
    const price = makeElement("p", "price", formatPrice(product.price));
    price.append(makeElement("span", "", "/мес."));
    const choose = makeElement("a", "button", "Выбрать");
    choose.href = "order.html?tariff=" + product.code;
    const add = makeElement("button", "secondary-button", "В корзину");
    add.type = "button";
    add.disabled = !product.isAvailable;
    add.addEventListener("click", function () {
        addToCart(product.id);
        status.textContent = product.title + " добавлен в корзину.";
        add.textContent = "Добавить ещё";
    });
    if (product.isAvailable) actions.append(price, choose, add);
    else actions.append(price, makeElement("p", "note", "Нет в наличии"));
    return actions;
}

function renderCards(list, container, status) {
    container.replaceChildren();
    list.forEach(function (product) {
        const card = makeElement("article", "tariff");
        const specs = makeElement("ul", "tariff-specs");
        productSpecs(product).forEach(function (spec) {
            specs.append(makeElement("li", "", spec[0] + ": " + spec[1]));
        });
        const details = makeElement("a", "details-link", "Подробнее");
        details.href = "product.html#" + product.code;
        card.append(productImage(product, "tariff-image"),
            makeElement("h3", "tariff-title", product.title),
            makeElement("p", "tariff-description", product.description),
            specs, details, productActions(product, status));
        container.append(card);
    });
}

function initCatalog() {
    const container = document.querySelector("#catalog-list");
    if (!container) return;
    const search = document.querySelector("#search");
    const category = document.querySelector("#category");
    const ram = document.querySelector("#ram-filter");
    const sort = document.querySelector("#sort");
    const status = document.querySelector("#catalog-status");

    function update() {
        const query = search.value.trim().toLowerCase();
        // Поиск и оба фильтра работают вместе.
        let result = products.filter(function (product) {
            return product.title.toLowerCase().includes(query)
                && (category.value === "all" || product.category === category.value)
                && product.ram >= Number(ram.value);
        });
        // Сортируем копию, не изменяя исходный массив.
        if (sort.value === "asc") result = [...result].sort((a, b) => a.price - b.price);
        if (sort.value === "desc") result = [...result].sort((a, b) => b.price - a.price);
        if (sort.value === "title") result = [...result].sort((a, b) => a.title.localeCompare(b.title, "ru"));
        renderCards(result, container, status);
        document.querySelector("#filter-count").textContent = "Найдено тарифов: " + result.length;
        document.querySelector("#catalog-empty").hidden = result.length !== 0;
        status.textContent = "";
    }

    function reset() {
        search.value = "";
        category.value = "all";
        ram.value = "0";
        sort.value = "default";
        update();
        search.focus();
    }

    search.addEventListener("input", update);
    category.addEventListener("change", update);
    ram.addEventListener("change", update);
    sort.addEventListener("change", update);
    document.querySelector("#reset-filters").addEventListener("click", reset);
    document.querySelector("#empty-reset").addEventListener("click", reset);
    update();
}

function initPopular() {
    const container = document.querySelector("#popular-list");
    if (container) renderCards(products.slice(0, 3), container, document.querySelector("#popular-status"));
}

function initProductPage() {
    const container = document.querySelector("#product-list");
    if (!container) return;
    products.forEach(function (product) {
        const card = makeElement("section", "detail-card");
        card.id = product.code;
        const info = makeElement("div");
        const wrapper = makeElement("div", "table-wrapper");
        const table = makeElement("table", "product-table");
        table.append(makeElement("caption", "", "Характеристики сервера"));
        const body = makeElement("tbody");
        productSpecs(product).forEach(function (spec) {
            const row = makeElement("tr");
            const heading = makeElement("th", "", spec[0]);
            heading.scope = "row";
            row.append(heading, makeElement("td", "", spec[1]));
            body.append(row);
        });
        table.append(body);
        wrapper.append(table);
        info.append(makeElement("h2", "", product.title),
            makeElement("p", "", product.description), wrapper,
            productActions(product, document.querySelector("#product-status")));
        card.append(productImage(product, "detail-image"), info);
        container.append(card);
    });
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
}
