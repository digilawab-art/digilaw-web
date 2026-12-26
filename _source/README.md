# Dagbokssidorna

Redigera mallen i `_source/home.html`, texterna i `arsringar/assets/home-copy.js` och
`arsringar/assets/diary-copy.js`, samt vid behov stilar och interaktion i `home.css` och `home.js`.
Kör från projektroten med Node.js och fullständigt språkstöd.

```sh
node _source/build.mjs
node _source/build.mjs --check
git diff --check
```

Checka in de genererade HTML-filerna och sitemap.xml tillsammans med källorna.
GitHub Pages publicerar från main. Katalogen _source ingår inte i Jekyll-utdata.

Behåll /arsringar/index.html för befintliga kampanjer, App Store och support.
Den visar samma innehåll som /arsringar/ och kan välja språk utifrån lang,
sparat val eller webbläsaren. Språkspecifika sökträffar går till fasta adresser.
Nyckeln en motsvarar en-US för skärmbilder och /arsringar/en-us/.
Vid ett nytt språk behövs även skärmbilder för fyra vyer, App Store-märke,
integritetspolicy, kontroll av språkreserv och uppdaterad kontroll av antalet språk.

Kontrollera webbplatskartan och att samtliga språkadresser ger HTTP 200 efter
publicering. Kontrollera indexering och sökfrågor separat i Search Console.
Lägg inga rapporter eller inloggningsuppgifter i den publika källkoden.
Behåll Googles verifieringstagg i rotens index.html.
