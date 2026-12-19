(() => {
    const en = {
        languageName: "English", brand: "Heartwood Diary", badge: "en-US",
        features: "Features", privacy: "Privacy", support: "Support", policy: "Privacy policy",
        eyebrow: "Private multi-year diary", day: "Same day,", years: "year after year.",
        intro: "Write a few lines about today. Next year, on this very day, your words will be waiting for you.",
        gallery: "See the app", devices: "Free to download for iPhone and iPad", download: "Download on the App Store",
        photo: "More than words", photoText: "Keep a photo of the kitchen table, or the sound of someone laughing, alongside your words.",
        ring: "Your year ring", ringText: "Each day you write adds color to your ring. Tap a day to read it again.",
        letter: "Future Mail", letterText: "Write a letter to your future self and choose when to open it. Your first letter is included.",
        privateTitle: "Your diary stays yours.", privateText: "Your entries stay on your device. No account, ads or tracking. With Premium, you can choose to sync using your own iCloud.",
        menu: "Menu", language: "Language", close: "Close", next: "Next", prev: "Previous"
    };
    const english = { ...en, ringText: en.ringText.replace("color", "colour") };
    const es = {
        languageName: "Español", brand: "Anillos del tiempo", badge: "es-ES",
        features: "Funciones", privacy: "Privacidad", support: "Ayuda", policy: "Política de privacidad",
        eyebrow: "Diario privado de varios años", day: "El mismo día,", years: "año tras año.",
        intro: "Escribe unas líneas sobre tu día. El año que viene, en esta misma fecha, tus palabras te estarán esperando.",
        gallery: "Ver la app", devices: "Descarga gratuita para iPhone y iPad", download: "Descárgala en el App Store",
        photo: "Más que palabras", photoText: "Guarda junto a tus palabras una foto de la mesa de la cocina o el sonido de una carcajada.",
        ring: "Tu anillo del año", ringText: "Cada día que escribes añade color a tu anillo. Toca un día para volver a leerlo.",
        letter: "Correo al futuro", letterText: "Escribe una carta a tu yo del futuro y elige cuándo abrirla. La primera está incluida.",
        privateTitle: "Tu diario es solo tuyo.", privateText: "Tus entradas se guardan en tu dispositivo. Sin cuentas, anuncios ni rastreo. Con Premium puedes sincronizarlas con tu propia cuenta de iCloud.",
        menu: "Menú", language: "Idioma", close: "Cerrar", next: "Siguiente", prev: "Anterior"
    };
    const fr = {
        languageName: "Français", brand: "Bois de Cœur", badge: "fr-FR",
        features: "Fonctionnalités", privacy: "Confidentialité", support: "Assistance", policy: "Politique de confidentialité",
        eyebrow: "Journal intime sur plusieurs années", day: "Le même jour,", years: "année après année.",
        intro: "Écris quelques lignes sur ta journée. L’année prochaine, à la même date, tes mots t’attendront.",
        gallery: "Voir l’app", devices: "Téléchargement gratuit sur iPhone et iPad", download: "Télécharger dans l’App Store",
        photo: "Au-delà des mots", photoText: "Ajoute à tes mots une photo de la table de la cuisine ou le son d’un éclat de rire.",
        ring: "Ton anneau de l’année", ringText: "Chaque jour où tu écris ajoute de la couleur à ton anneau. Touche une date pour relire ta journée.",
        letter: "Lettres pour plus tard", letterText: "Écris une lettre à la personne que tu seras et choisis quand l’ouvrir. La première est offerte.",
        privateTitle: "Ton journal t’appartient.", privateText: "Tes notes restent sur ton appareil. Sans compte, sans publicité et sans suivi. Avec Premium, tu peux les synchroniser via ton propre compte iCloud.",
        menu: "Menu", language: "Langue", close: "Fermer", next: "Suivant", prev: "Précédent"
    };
    window.ArsringarHomeCopy = {
        sv: {
            languageName: "Svenska", brand: "Årsringar", badge: "sv-SE",
            features: "Om appen", privacy: "Integritet", support: "Support", policy: "Integritetspolicy",
            eyebrow: "Privat flerårsdagbok", day: "Samma dag,", years: "år efter år.",
            intro: "Skriv några rader om din dag. Nästa år, på samma datum, får du läsa dem igen.",
            gallery: "Se appen", devices: "Gratis att hämta för iPhone och iPad", download: "Hämta i App Store",
            photo: "Mer än ord", photoText: "Spara en bild av frukostbordet eller ljudet av någons skratt tillsammans med det du skriver.",
            ring: "Din årsring", ringText: "Varje dag du skriver får färg i din årsring. Tryck på en dag för att läsa den igen.",
            letter: "Framtidspost", letterText: "Skriv ett brev till ditt framtida jag och välj när det ska öppnas. Första brevet ingår.",
            privateTitle: "Din dagbok är din.", privateText: "Det du skriver sparas på din enhet. Inget konto, ingen reklam, ingen spårning. Med Premium kan du välja att synka via ditt eget iCloud.",
            menu: "Meny", language: "Språk", close: "Stäng", next: "Nästa", prev: "Föregående"
        },
        en,
        "en-GB": { ...english, languageName: "English (UK)" },
        "en-AU": { ...english, languageName: "English (Australia)" },
        "en-CA": { ...english, languageName: "English (Canada)" },
        da: {
            languageName: "Dansk", brand: "Årsringe", badge: "da-DK",
            features: "Om appen", privacy: "Privatliv", support: "Support", policy: "Privatlivspolitik",
            eyebrow: "Privat flerårsdagbog", day: "Samme dag,", years: "år efter år.",
            intro: "Skriv et par linjer om din dag. Næste år, på samme dato, kan du læse dem igen.",
            gallery: "Se appen", devices: "Hent gratis til iPhone og iPad", download: "Hent i App Store",
            photo: "Mere end ord", photoText: "Gem et billede af morgenbordet eller lyden af et grin sammen med dine ord.",
            ring: "Din årsring", ringText: "Hver dag, du skriver, får farve i din årsring. Tryk på en dag for at læse den igen.",
            letter: "Fremtidspost", letterText: "Skriv et brev til dit fremtidige jeg, og vælg, hvornår det skal åbnes. Det første brev er inkluderet.",
            privateTitle: "Din dagbog er din.", privateText: "Det, du skriver, gemmes på din enhed. Ingen konto, reklamer eller sporing. Med Premium kan du vælge at synkronisere via din egen iCloud.",
            menu: "Menu", language: "Sprog", close: "Luk", next: "Næste", prev: "Forrige"
        },
        "de-DE": {
            languageName: "Deutsch", brand: "Jahresringe", badge: "de-DE",
            features: "Funktionen", privacy: "Datenschutz", support: "Support", policy: "Datenschutzerklärung",
            eyebrow: "Privates Mehrjahrestagebuch", day: "Derselbe Tag,", years: "Jahr für Jahr.",
            intro: "Schreib ein paar Zeilen über deinen Tag. Nächstes Jahr, am selben Datum, warten deine Worte auf dich.",
            gallery: "App ansehen", devices: "Kostenlos für iPhone und iPad laden", download: "Laden im App Store",
            photo: "Mehr als Worte", photoText: "Ergänze deine Zeilen mit einem Foto vom Frühstückstisch oder dem Lachen eines lieben Menschen.",
            ring: "Dein Jahresring", ringText: "Jeder Tag, an dem du schreibst, bringt Farbe in deinen Jahresring. Tippe auf einen Tag und lies ihn noch einmal.",
            letter: "Zukunftspost", letterText: "Schreib deinem zukünftigen Ich einen Brief und wähle, wann er sich öffnen lässt. Der erste Brief ist inklusive.",
            privateTitle: "Dein Tagebuch gehört dir.", privateText: "Deine Einträge bleiben auf deinem Gerät. Kein Konto, keine Werbung, kein Tracking. Mit Premium kannst du sie über deine eigene iCloud synchronisieren.",
            menu: "Menü", language: "Sprache", close: "Schließen", next: "Weiter", prev: "Zurück"
        },
        "es-ES": es,
        "es-MX": {
            ...es, languageName: "Español (México)", badge: "es-MX", years: "año con año.",
            intro: "Escribe unas líneas sobre tu día. El próximo año, en esta misma fecha, tus palabras te estarán esperando.",
            ringText: "Cada día que escribes le da color a tu anillo. Toca un día para volver a leerlo.",
            download: "Descárgala en el App Store"
        },
        fi: {
            languageName: "Suomi", brand: "Vuosirenkaat", badge: "fi-FI",
            features: "Ominaisuudet", privacy: "Tietosuoja", support: "Tuki", policy: "Tietosuojakäytäntö",
            eyebrow: "Yksityinen monivuotinen päiväkirja", day: "Sama päivä,", years: "vuosi vuodelta.",
            intro: "Kirjoita muutama rivi päivästäsi. Ensi vuonna samana päivänä voit lukea ne uudelleen.",
            gallery: "Katso kuvat", devices: "Lataa ilmaiseksi iPhonelle ja iPadille", download: "Lataa App Storesta",
            photo: "Enemmän kuin sanoja", photoText: "Liitä tekstin mukaan kuva aamiaispöydästä tai äänite rakkaan ihmisen naurusta.",
            ring: "Vuosirenkaasi", ringText: "Jokainen kirjoituspäivä saa värin vuosirenkaassasi. Napauta päivää ja lue merkintä uudelleen.",
            letter: "Tulevaisuuden posti", letterText: "Kirjoita kirje tulevalle itsellesi ja valitse avauspäivä. Ensimmäinen kirje on ilmainen.",
            privateTitle: "Päiväkirjasi on sinun.", privateText: "Merkintäsi säilyvät laitteellasi. Ei käyttäjätiliä, mainoksia tai seurantaa. Premiumilla voit synkronoida merkintäsi oman iCloud-tilisi kautta.",
            menu: "Valikko", language: "Kieli", close: "Sulje", next: "Seuraava", prev: "Edellinen"
        },
        "fr-FR": fr,
        "fr-CA": { ...fr, languageName: "Français (Canada)", badge: "fr-CA", years: "d’année en année." },
        it: {
            languageName: "Italiano", brand: "Anelli del tempo", badge: "it-IT",
            features: "Funzioni", privacy: "Privacy", support: "Assistenza", policy: "Informativa sulla privacy",
            eyebrow: "Diario privato pluriennale", day: "Lo stesso giorno,", years: "anno dopo anno.",
            intro: "Scrivi qualche riga sulla tua giornata. L’anno prossimo, in questa stessa data, ritroverai le tue parole.",
            gallery: "Scopri l’app", devices: "Download gratuito per iPhone e iPad", download: "Scarica su App Store",
            photo: "Oltre le parole", photoText: "Aggiungi alle tue parole una foto della tavola a colazione o il suono di una risata.",
            ring: "Il tuo anello dell’anno", ringText: "Ogni giorno in cui scrivi aggiunge colore al tuo anello. Tocca un giorno per rileggerlo.",
            letter: "Posta per il futuro", letterText: "Scrivi una lettera al tuo io futuro e scegli quando aprirla. La prima lettera è inclusa.",
            privateTitle: "Il diario è solo tuo.", privateText: "Le tue note restano sul tuo dispositivo. Nessun account, nessuna pubblicità, nessun tracciamento. Con Premium puoi sincronizzarle tramite il tuo account iCloud.",
            menu: "Menu", language: "Lingua", close: "Chiudi", next: "Avanti", prev: "Indietro"
        },
        "nl-NL": {
            languageName: "Nederlands", brand: "Jaarringen", badge: "nl-NL",
            features: "Functies", privacy: "Privacy", support: "Support", policy: "Privacybeleid",
            eyebrow: "Persoonlijk meerjarendagboek", day: "Dezelfde dag,", years: "jaar na jaar.",
            intro: "Schrijf een paar regels over je dag. Volgend jaar, op dezelfde datum, lees je ze weer terug.",
            gallery: "Bekijk de app", devices: "Gratis te downloaden voor iPhone en iPad", download: "Download in de App Store",
            photo: "Meer dan woorden", photoText: "Bewaar bij je tekst een foto van de ontbijttafel of een opname van iemands lach.",
            ring: "Jouw jaarring", ringText: "Elke dag waarop je schrijft, krijgt kleur in je jaarring. Tik op een dag om terug te lezen wat je schreef.",
            letter: "Toekomstpost", letterText: "Schrijf een brief aan je toekomstige zelf en kies wanneer je hem wilt openen. De eerste brief is inbegrepen.",
            privateTitle: "Je dagboek is van jou.", privateText: "Je teksten blijven op je apparaat. Geen account, reclame of tracking. Met Premium kun je ze via je eigen iCloud-account synchroniseren.",
            menu: "Menu", language: "Taal", close: "Sluiten", next: "Volgende", prev: "Vorige"
        },
        no: {
            languageName: "Norsk", brand: "Årringer", badge: "no-NO",
            features: "Om appen", privacy: "Personvern", support: "Brukerstøtte", policy: "Personvernerklæring",
            eyebrow: "Privat flerårsdagbok", day: "Samme dag,", years: "år etter år.",
            intro: "Skriv noen linjer om dagen din. Neste år, på samme dato, kan du lese dem igjen.",
            gallery: "Se appen", devices: "Gratis å laste ned for iPhone og iPad", download: "Last ned fra App Store",
            photo: "Mer enn ord", photoText: "Ta vare på et bilde av frokostbordet eller lyden av en latter sammen med det du skriver.",
            ring: "Årringen din", ringText: "Hver dag du skriver, får farge i årringen din. Trykk på en dag for å lese den igjen.",
            letter: "Fremtidspost", letterText: "Skriv et brev til ditt fremtidige jeg og velg når det skal åpnes. Det første brevet er inkludert.",
            privateTitle: "Dagboken er din.", privateText: "Det du skriver, lagres på enheten din. Ingen konto, reklame eller sporing. Med Premium kan du velge å synkronisere via din egen iCloud.",
            menu: "Meny", language: "Språk", close: "Lukk", next: "Neste", prev: "Forrige"
        },
        "pt-BR": {
            languageName: "Português (Brasil)", brand: "Anéis do Tempo", badge: "pt-BR",
            features: "Recursos", privacy: "Privacidade", support: "Suporte", policy: "Política de privacidade",
            eyebrow: "Diário privado para vários anos", day: "O mesmo dia,", years: "ano após ano.",
            intro: "Escreva algumas linhas sobre o seu dia. No ano que vem, nessa mesma data, suas palavras estarão esperando por você.",
            gallery: "Ver o app", devices: "Download grátis para iPhone e iPad", download: "Baixe na App Store",
            photo: "Além das palavras", photoText: "Guarde uma foto da mesa do café da manhã ou o som de uma risada junto com o que você escreve.",
            ring: "Seu anel do ano", ringText: "Cada dia em que você escreve ganha uma cor no seu anel. Toque em um dia para reler o que escreveu.",
            letter: "Correio para o futuro", letterText: "Escreva uma carta para o seu eu do futuro e escolha quando abri-la. A primeira carta está incluída.",
            privateTitle: "Seu diário é só seu.", privateText: "Suas anotações ficam no seu dispositivo. Sem cadastro, anúncios ou rastreamento. Com o Premium, você pode sincronizá-las pela sua própria conta do iCloud.",
            menu: "Menu", language: "Idioma", close: "Fechar", next: "Próxima", prev: "Anterior"
        },
        "pt-PT": {
            languageName: "Português (Portugal)", brand: "Anéis do Tempo", badge: "pt-PT",
            features: "Funcionalidades", privacy: "Privacidade", support: "Apoio", policy: "Política de privacidade",
            eyebrow: "Diário privado para vários anos", day: "O mesmo dia,", years: "ano após ano.",
            intro: "Escreve algumas linhas sobre o teu dia. Para o ano, nesta mesma data, podes voltar a lê-las.",
            gallery: "Ver a app", devices: "Descarga gratuita para iPhone e iPad", download: "Descarregar na App Store",
            photo: "Mais do que palavras", photoText: "Guarda uma fotografia da mesa do pequeno-almoço ou o som de uma gargalhada junto ao que escreves.",
            ring: "O teu anel do ano", ringText: "Cada dia em que escreves ganha cor no teu anel. Toca num dia para releres o que escreveste.",
            letter: "Correio para o futuro", letterText: "Escreve uma carta ao teu eu do futuro e escolhe quando a abrir. A primeira carta está incluída.",
            privateTitle: "O teu diário é só teu.", privateText: "As tuas notas ficam no teu dispositivo. Sem registo, publicidade ou seguimento. Com o Premium, podes sincronizá-las através da tua conta iCloud.",
            menu: "Menu", language: "Idioma", close: "Fechar", next: "Seguinte", prev: "Anterior"
        }
    };
})();
