// GitHub Pages serves the checked-in HTML. No build-time dependencies.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import assert from "node:assert/strict";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
globalThis.window = {};
await import("../arsringar/assets/home-copy.js");
await import("../arsringar/assets/diary-copy.js");
const copy = window.ArsringarHomeCopy;
const origin = "https://digilaw.se";
const home = "/arsringar/";
const template = readFileSync("_source/home.html", "utf8");
const escape = s => {
    assert(typeof s === "string" && s.trim(), "Missing translation or template value");
    return s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
};
function output(path, content) {
    if (process.argv.includes("--check")) {
        assert(readFileSync(path, "utf8") === content, "Outdated file: " + path);
    } else {
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, content);
    }
}

const locales = Object.entries(copy).map(([key, dict]) => {
    const lang = key === "en" ? "en-US" : key;
    const label = {en: "English (US)", "fr-FR": "Français (France)", "es-ES": "Español (España)"}[key] || dict.languageName;
    return { key, lang, label, path: home + lang.toLowerCase() + "/" };
});
assert.equal(locales.length, 17);
assert.equal(new Set(locales.map(l => copy[l.key].title)).size, locales.length);
const targets = new Map(locales.map(({lang, path}) => [lang, path]));
for (const lang of ["en-US", "es-ES", "fr-FR", "pt-PT", "de-DE", "nl-NL"]) {
    targets.set(lang.split("-")[0], targets.get(lang));
}
targets.set("x-default", home);
const alternates = Array.from(targets, ([lang, path]) =>
    `<link rel="alternate" hreflang="${lang}" href="${origin + path}">`).join("\n    ");
const links = locales.map(({key, lang, label, path}) =>
    `<a lang="${lang}" hreflang="${lang}" data-locale="${key}" href="${path}">${escape(label)}</a>`).join("\n                ");

function render({key, lang, path}) {
    const shared = path === home;
    const dict = copy[key];
    const fields = {
        ...dict, lang, key, canonical: origin + path, screen: key === "en" ? "en-US" : key,
        label: dict.languageName.split(" (")[0]
    };
    if (lang === "en-US") Object.assign(fields, window.ArsringarUSCopy);
    const options = locales.map(loc =>
        `<option value="${loc.key}" lang="${loc.lang}"${loc.key === key ? " selected" : ""}>${escape(loc.label)}</option>`).join("");
    const translations = shared ? ["home-copy", "diary-copy", "i18n"].map(name =>
        `<script src="/arsringar/assets/${name}.js?v=3"></script>`).join("\n    ") : "";
    const html = { alternates, links, options, translations };
    const page = template
        .replace(/data-i18n="(\w+)">/g, (tag, k) => tag + escape(fields[k]))
        .replace(/\{\{(\w+)\}\}/g, (_, k) => html[k] ?? escape(fields[k]))
        .replace(/^ +$/gm, "");
    assert(!page.includes("{{") && !page.includes("undefined"));
    for (const match of page.matchAll(/(?:src|href)="(\/arsringar\/(?:screens|assets)\/[^"?]+)/g)) {
        assert(existsSync("." + match[1]), "Missing " + match[1]);
    }
    for (const view of ["photo", "year-ring", "letter"]) {
        assert(existsSync(`arsringar/screens/${fields.screen}-${view}.webp`));
    }
    output("." + path + "index.html", page);
}

render({key: "en", lang: "en", path: home});
locales.forEach(render);
const urls = ["/", home, ...locales.map(l => l.path)];
output("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(path => `    <url><loc>${origin + path}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${locales.length} locales, ${targets.size} language references per page, ${urls.length} sitemap URLs.`);
