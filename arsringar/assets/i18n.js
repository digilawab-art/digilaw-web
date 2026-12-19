(() => {
    const defaultOptions = {
        defaultLanguage: "en",
        descriptionKey: "description",
        storageKey: "arsringar-language",
        titleKey: "title"
    };

    const defaultLanguages = ["sv", "en", "en-GB", "en-AU", "en-CA", "da", "de-DE", "es-ES", "es-MX", "fi", "fr-FR", "fr-CA", "it", "nl-NL", "no", "pt-BR", "pt-PT"];

    function supportedLanguages(copy, explicitLanguages) {
        return explicitLanguages || Object.keys(copy || {}).filter((key) => key !== "default");
    }

    function storedLanguage(storageKey) {
        try {
            return localStorage.getItem(storageKey);
        } catch {
            return null;
        }
    }

    function rememberLanguage(lang, storageKey, normalizeLanguage) {
        const normalized = normalizeLanguage(lang);
        try {
            localStorage.setItem(storageKey, normalized);
        } catch {
            // localStorage can be unavailable in strict privacy contexts.
        }
    }

    function languageNormalizer(languages) {
        return function normalizeLanguage(value) {
            if (!value) {
                return null;
            }
            const cleaned = String(value).trim().replace("_", "-");
            const lower = cleaned.toLowerCase();
            const aliases = {
                da: "da",
                de: "de-DE",
                en: "en",
                es: "es-ES",
                fi: "fi",
                fr: "fr-FR",
                nb: "no",
                nn: "no",
                no: "no",
                nl: "nl-NL",
                pt: "pt-PT",
                "pt-br": "pt-BR",
                "pt-brasil": "pt-BR",
                "pt-brazil": "pt-BR"
            };
            if (aliases[lower] && languages.includes(aliases[lower])) {
                return aliases[lower];
            }
            const exact = languages.find((lang) => lang.toLowerCase() === lower);
            if (exact) {
                return exact;
            }
            const prefix = lower.split("-")[0];
            if (aliases[prefix] && languages.includes(aliases[prefix])) return aliases[prefix];
            return languages.find((lang) => lang.toLowerCase() === prefix) || null;
        };
    }

    function initialLanguage({ defaultLanguage, normalizeLanguage, storageKey }) {
        const params = new URLSearchParams(window.location.search);
        const requested = params.get("lang");
        const stored = storedLanguage(storageKey);
        const preferred = navigator.languages || [navigator.language];
        return [requested, stored, ...preferred, defaultLanguage].map(normalizeLanguage).find(Boolean) || defaultLanguage;
    }

    function localizedUrl(path, lang) {
        return `${path}?lang=${encodeURIComponent(lang)}`;
    }

    function updateLinkedPages(linkedPages, lang) {
        linkedPages.forEach(({ id, path }) => {
            const link = document.getElementById(id);
            if (link) {
                link.href = localizedUrl(path, lang);
            }
        });
    }

    function hydrateEmailLinks() {
        document.querySelectorAll(".spam-safe").forEach((element) => {
            const user = element.getAttribute("data-u");
            const host = element.getAttribute("data-h");
            if (user && host) {
                const email = `${atob(user).replace(/\s/g, "")}@${atob(host).replace(/\s/g, "")}`;
                element.href = `mailto:${email}`;
                element.textContent = email;
            }
        });
    }

    function initPage(options) {
        const config = { ...defaultOptions, ...options };
        const languages = supportedLanguages(config.copy, config.languages) || defaultLanguages;
        const normalizeLanguage = languageNormalizer(languages);
        const copy = config.copy || {};
        const fallback = copy[config.defaultLanguage] || copy.sv || {};

        function setLanguage(lang, updateUrl = true) {
            const normalized = normalizeLanguage(lang) || config.defaultLanguage;
            const dictionary = copy[normalized] || fallback;
            document.documentElement.lang = normalized;

            const title = dictionary[config.titleKey];
            if (title) {
                document.title = title;
            }

            const description = dictionary[config.descriptionKey];
            const metaDescription = document.querySelector('meta[name="description"]');
            if (description && metaDescription) {
                metaDescription.setAttribute("content", description);
            }

            document.querySelectorAll("[data-i18n]").forEach((element) => {
                const key = element.getAttribute("data-i18n");
                if (dictionary[key]) {
                    element.textContent = dictionary[key];
                }
            });

            document.querySelectorAll("[data-lang]").forEach((button) => {
                const active = button.getAttribute("data-lang") === normalized;
                button.classList.toggle("active", active);
                button.setAttribute("aria-pressed", String(active));
            });

            document.querySelectorAll("[data-lang-select]").forEach((select) => {
                select.value = normalized;
            });

            updateLinkedPages(config.linkedPages || [], normalized);

            if (typeof config.onLanguageChange === "function") {
                config.onLanguageChange({ dictionary, lang: normalized, localizedUrl });
            }

            if (updateUrl) {
                rememberLanguage(normalized, config.storageKey, normalizeLanguage);
                const url = new URL(window.location.href);
                url.searchParams.set("lang", normalized);
                window.history.replaceState({}, "", url);
            }
        }

        document.querySelectorAll("[data-lang]").forEach((button) => {
            button.addEventListener("click", () => setLanguage(button.getAttribute("data-lang")));
        });

        document.querySelectorAll("[data-lang-select]").forEach((select) => {
            select.innerHTML = "";
            languages.forEach((lang) => {
                const option = document.createElement("option");
                const dictionary = copy[lang] || {};
                option.value = lang;
                option.textContent = dictionary.languageName || lang;
                select.appendChild(option);
            });
            select.addEventListener("change", () => setLanguage(select.value));
        });

        hydrateEmailLinks();

        const initialLang = initialLanguage({
            defaultLanguage: config.defaultLanguage,
            normalizeLanguage,
            storageKey: config.storageKey
        });
        const requestedLang = new URLSearchParams(window.location.search).get("lang");
        setLanguage(initialLang, Boolean(requestedLang));

        return { localizedUrl, normalizeLanguage, setLanguage };
    }

    window.ArsringarI18n = { initPage };
})();
