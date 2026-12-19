(() => {
    const menu = document.getElementById("menu");
    const nav = document.getElementById("mobile-nav");
    const dialog = document.querySelector("dialog");
    const screen = document.getElementById("screen");
    const views = [
        ["today", "brand", "intro"],
        ["photo", "photo", "photoText"],
        ["year-ring", "ring", "ringText"],
        ["letter", "letter", "letterText"]
    ];
    let current, copy, locale;

    function updatePage({ dictionary, lang }) {
        copy = dictionary;
        locale = lang === "en" ? "en-US" : lang;
        document.getElementById("language-name").textContent = copy.languageName.split(" (")[0];
        document.querySelector("select").setAttribute("aria-label", copy.language);
        menu.setAttribute("aria-label", copy.menu);
        for (const key of ["close", "prev", "next"]) {
            dialog.querySelector("." + key).setAttribute("aria-label", copy[key]);
        }
        document.querySelectorAll(".store img").forEach(image => {
            image.src = "assets/badges/" + copy.badge + ".svg";
            image.alt = copy.download;
        });
        document.getElementById("today").src = "screens/" + locale + "-today.webp";
        document.getElementById("today").alt = copy.gallery + " · " + copy.brand;
    }

    window.ArsringarI18n.initPage({
        copy: window.ArsringarHomeCopy,
        titleKey: "brand",
        descriptionKey: "intro",
        linkedPages: [{ id: "privacy-link", path: "privacy.html" }],
        onLanguageChange: updatePage
    });

    function showMenu(open) {
        menu.setAttribute("aria-expanded", String(open));
        nav.hidden = !open;
    }
    menu.addEventListener("click", () => showMenu(nav.hidden));
    document.addEventListener("click", event => {
        if (!menu.contains(event.target)) showMenu(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !nav.hidden) {
            showMenu(false);
            menu.focus();
        }
    });

    function showView(index) {
        current = (index + views.length) % views.length;
        const [name, title, description] = views[current];
        screen.src = "screens/" + locale + "-" + name + ".webp";
        screen.alt = copy[title];
        document.getElementById("view-title").textContent = copy[title];
        document.getElementById("view-description").textContent = copy[description];
        document.getElementById("position").textContent = (current + 1) + " / " + views.length;
    }
    document.querySelectorAll("[data-view]").forEach(button => {
        button.addEventListener("click", () => {
            showView(views.findIndex(([id]) => id === button.dataset.view));
            dialog.showModal();
        });
    });
    dialog.querySelector(".prev").addEventListener("click", () => showView(current - 1));
    dialog.querySelector(".next").addEventListener("click", () => showView(current + 1));
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") showView(current - 1);
        if (event.key === "ArrowRight") showView(current + 1);
    });
    let startX;
    screen.addEventListener("pointerdown", event => { startX = event.clientX; });
    screen.addEventListener("pointerup", event => {
        const distance = event.clientX - startX;
        if (Math.abs(distance) > 45) showView(current + (distance < 0 ? 1 : -1));
    });
})();
