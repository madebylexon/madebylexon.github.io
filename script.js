async function loadComponent(id, file) {
    const response = await fetch(file);
    document.getElementById(id).innerHTML = await response.text();
}

async function init() {
    await Promise.all([
        loadComponent("header", "/components/header.html"),
        loadComponent("footer", "/components/footer.html")
    ]);

    document.getElementById("current-year").textContent =
        new Date().getFullYear();
}


init();
