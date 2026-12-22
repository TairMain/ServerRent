// Все тарифы хранятся в одном массиве объектов.
const products = [
    { id: 1, code: "basic", title: "Базовый", category: "start", price: 199, isAvailable: true, cpu: 1, ram: 1, disk: 10, databases: 3, description: "Для небольшого сайта или учебного проекта." },
    { id: 2, code: "optimal", title: "Оптимальный", category: "start", price: 399, isAvailable: true, cpu: 2, ram: 4, disk: 30, databases: 5, description: "Для нескольких сайтов со средней нагрузкой." },
    { id: 3, code: "boost", title: "Буст", category: "business", price: 799, isAvailable: true, cpu: 4, ram: 8, disk: 60, databases: 10, description: "Для проектов с повышенными требованиями к ресурсам." },
    { id: 4, code: "professional", title: "Профессиональный", category: "business", price: 1199, isAvailable: true, cpu: 6, ram: 12, disk: 100, databases: 15, description: "Для крупных сайтов и рабочих сервисов." },
    { id: 5, code: "premium", title: "Премиум", category: "business", price: 1699, isAvailable: true, cpu: 8, ram: 16, disk: 160, databases: 20, description: "Для нескольких крупных проектов и больших объёмов данных." },
    { id: 6, code: "ultra", title: "Ультра", category: "power", price: 2799, isAvailable: true, cpu: 12, ram: 32, disk: 250, databases: 30, description: "Для ресурсоёмких приложений и больших проектов." },
    { id: 7, code: "extreme", title: "Экстрим", category: "power", price: 4499, isAvailable: true, cpu: 16, ram: 64, disk: 500, databases: 50, description: "Для высоконагруженных сервисов и нескольких приложений." },
    { id: 8, code: "maximum", title: "Максимум", category: "power", price: 6999, isAvailable: true, cpu: 24, ram: 128, disk: 1000, databases: 80, description: "Для самых требовательных проектов и крупных баз данных." }
];

function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₽";
}

// Создание элемента без вставки HTML-строк.
function makeElement(tag, className = "", text = "") {
    const element = document.createElement(tag);
    if (className) element.classList.add(className);
    element.textContent = text;
    return element;
}

function productImage(product, className) {
    const img = makeElement("img", className);
    const path = "images/server-" + product.code;
    img.src = path + "-640.webp";
    img.srcset = path + "-320.webp 320w, " + path + "-640.webp 640w, " + path + "-960.webp 960w";
    img.sizes = "(min-width: 1200px) 300px, (min-width: 768px) 42vw, 90vw";
    img.width = 640;
    img.height = 360;
    img.alt = "Иллюстрация сервера " + product.title;
    img.loading = "lazy";
    return img;
}

function productSpecs(product) {
    return [
        ["Процессор", product.cpu === 1 ? "1 ядро AMD Ryzen, до 4,3 ГГц" : product.cpu + (product.cpu === 2 || product.cpu === 4 || product.cpu === 24 ? " виртуальных ядра AMD Ryzen" : " виртуальных ядер AMD Ryzen")],
        ["ОЗУ", product.ram + " ГБ DDR4/DDR5"],
        ["Диск", product.disk + " ГБ NVMe SSD"],
        ["Базы MySQL", product.databases + " шт. (phpMyAdmin)"]
    ];
}
