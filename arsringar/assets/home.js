(() => {
    function firstScreenshot(lang) {
        const screenshots = window.ArsringarScreenshots || {};
        const localized = screenshots[lang] || screenshots.sv || [];
        return localized[0] || null;
    }

    function updatePreview({ dictionary, lang }) {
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
