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
    let current;
    const select = document.getElementById("language-select");
    const today = document.getElementById("today");
    const languages = document.querySelectorAll("#languages a");
    const screenPath = lang => "/arsringar/screens/" + (lang === "en" ? "en-US" : lang) + "-";

    // Only the original, shared campaign URL detects the visitor's language.
    // Every locale URL works independently of scripts and stored preferences.
    if (window.ArsringarHomeCopy) {
        window.ArsringarI18n.initPage({
            copy: window.ArsringarHomeCopy,
            linkedPages: [{ id: "privacy-link", path: "/arsringar/privacy.html" }],
            onLanguageChange({ dictionary: copy, lang }) {
                select.value = lang;
                document.getElementById("language-name").textContent = copy.languageName.split(" (")[0];
                select.setAttribute("aria-label", copy.language);
                menu.setAttribute("aria-label", copy.menu);
                for (const key of ["close", "prev", "next"]) {
                    dialog.querySelector("." + key).setAttribute("aria-label", copy[key]);
                }
                document.querySelectorAll(".store img").forEach(image => {
                    image.src = "/arsringar/assets/badges/" + copy.badge + ".svg";
                    image.alt = copy.download;
                });
                today.src = screenPath(lang) + "today.webp";
                today.alt = copy.gallery + " · " + copy.brand;
            }
        });
    }
    const language = select.value;
    window.addEventListener("pageshow", () => { select.value = language; });
    function remember(link) {
        try {
            localStorage.setItem("arsringar-language", link.dataset.locale);
        } catch {
            // Language links also work with storage disabled.
        }
    }
    for (const link of languages) {
        link.addEventListener("click", () => remember(link));
    }
    select.addEventListener("change", () => {
        const link = Array.from(languages).find(a => a.dataset.locale === select.value);
        const url = new URL(link.href);
        url.search = location.search;
        url.searchParams.delete("lang");
        url.hash = location.hash;
        remember(link);
        location.assign(url);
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
        const text = key => document.querySelector('[data-i18n="' + key + '"]').textContent;
        screen.src = screenPath(language) + name + ".webp";
        screen.alt = text(title);
        document.getElementById("view-title").textContent = text(title);
        document.getElementById("view-description").textContent = text(description);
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
