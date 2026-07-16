(() => {
    const appStoreBadgeLocales = {
        sv: "sv-SE",
        en: "en-US",
        es: "es-ES",
        fr: "fr-FR",
        it: "it-IT",
        "pt-BR": "pt-BR"
    };

    function updateAppStoreBadges({ dictionary, lang }) {
        const badgeLocale = appStoreBadgeLocales[lang] || "en-US";
        const badgeSource = `https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/${badgeLocale}?releaseDate=1783666800&h=60`;
        const badgeAlt = dictionary.appStoreBadgeAlt || "Download on the App Store";

        document.querySelectorAll("[data-app-store-badge]").forEach((badge) => {
            badge.setAttribute("aria-label", badgeAlt);
            const image = badge.querySelector("img");
            if (image) {
                image.src = badgeSource;
                image.alt = badgeAlt;
            }
        });
    }

    function firstScreenshot(lang) {
        const screenshots = window.ArsringarScreenshots || {};
        const localized = screenshots[lang] || screenshots.sv || [];
        return localized[0] || null;
    }

    function updatePreview({ dictionary, lang }) {
        updateAppStoreBadges({ dictionary, lang });

        const screenshot = firstScreenshot(lang);
        const previewBackdrop = document.getElementById("preview-backdrop");
        const previewPhone = document.getElementById("preview-phone");
        if (screenshot && previewBackdrop) {
            previewBackdrop.src = screenshot.src;
        }
        if (screenshot && previewPhone) {
            previewPhone.src = screenshot.src;
            previewPhone.alt = dictionary[screenshot.altKey] || dictionary.previewAlt || "Heartwood Diary app preview";
        }
    }

    window.ArsringarI18n.initPage({
        copy: window.ArsringarHomeCopy,
        linkedPages: [
            { id: "privacy-link", path: "privacy.html" }
        ],
        onLanguageChange: updatePreview
    });
})();
