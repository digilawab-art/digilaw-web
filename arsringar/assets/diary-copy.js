// Home page search snippets, examples and answers. The shared App Store URL
// also uses these strings when a visitor's preferred language is detected.
(() => {
    const english = {
        title: "Heartwood Diary – Private daily journal for iPhone and iPad",
        description: "Keep a five-year diary on your iPhone or iPad. Write a line, add a photo or voice note and read past entries on the same date. Lock it with Face ID.",
        example: "Two entries, a year apart",
        recent: "Maya rode all the way to the library. I had to run to keep up.",
        older: "Took the training wheels off Maya’s bike. She made me promise not to let go.",
        guide: "How a five-year diary works",
        how: "Think of a book with one page for each date. Write a line today. Next year, when you open Heartwood on the same date, you’ll see that line just below your new entry.",
        start: "How do I start a daily journal?",
        prompt: "Try answering one question tonight. What did someone say that you’d like to remember? Jot down their exact words. You can start on any date and skip days.",
        lock: "Can I lock my diary?",
        unlock: "Yes. Turn on the app lock in Settings. You can use Face ID or Touch ID on devices that support it."
    };
    // The shared App Store link keeps generic English as its fallback.
    window.ArsringarUSCopy = {
        title: "Heartwood Diary – Daily journal with a lock for iPhone",
        description: "Keep a private photo journal on iPhone and iPad. Write a line a day, record a voice note, and see past entries on this date. Lock your diary with Face ID.",
        recent: "The twins made pancakes on their own today. I only found out when I smelled the first batch.",
        older: "Saturday pancakes. Two kids on stools, four hands on the whisk, flour on the ceiling.",
        guide: "What is a five-year diary?",
        how: "A five-year diary puts entries from the same date together. In Heartwood, open today’s page to write a few lines and look back at the words, photos, and voice notes you saved on this day in past years.",
        start: "What can I write in a one-line journal?",
        prompt: "Think about a meal you shared today. What was on the table, and who made you laugh? Write one sentence while you can still hear their voice."
    };
    const spanish = {
        title: "Anillos del tiempo – Diario personal para iPhone y iPad",
        description: "Escribe un diario de cinco años con fotos y notas de voz. Relee lo que escribiste el mismo día de otros años y protege tu diario con Face ID.",
        example: "Dos entradas, un año de diferencia",
        recent: "Vera ha ido en bici hasta la biblioteca. He tenido que correr para seguirle el ritmo.",
        older: "Le he quitado los ruedines a la bici de Vera. Me ha hecho prometer que no la soltaría.",
        guide: "Cómo funciona un diario de cinco años",
        how: "Imagina un cuaderno con una página para cada fecha. Escribe una línea hoy. Cuando abras el diario el mismo día del año que viene, verás esa línea debajo de tu nueva entrada.",
        start: "¿Cómo empiezo a escribir un diario?",
        prompt: "Piensa en algo que te hayan dicho hoy y que quieras recordar. Apúntalo tal como lo has oído. Puedes empezar cualquier día y no hace falta escribir a diario.",
        lock: "¿Puedo bloquear mi diario?",
        unlock: "Sí. Activa el bloqueo de la app en Ajustes. Puedes usar Face ID o Touch ID si tu dispositivo lo permite."
    };
    const french = {
        title: "Bois de Cœur – Journal intime pour iPhone et iPad",
        description: "Tiens un journal sur cinq ans avec des photos et des notes vocales. Relis tes souvenirs à la même date chaque année et protège ton journal avec Face ID.",
        example: "Deux pages à un an d’écart",
        recent: "Léa est allée jusqu’à la bibliothèque à vélo. J’ai dû courir pour la suivre.",
        older: "On a enlevé les petites roues du vélo de Léa. Elle m’a fait promettre de ne pas la lâcher.",
        guide: "Comment tenir un journal sur cinq ans ?",
        how: "Imagine un carnet avec une page par date. Écris une ligne aujourd’hui. L’an prochain, en ouvrant ton journal à la même date, tu retrouveras cette ligne sous ta nouvelle note.",
        start: "Que mettre dans mon journal intime ?",
        prompt: "Repense à une phrase que tu as entendue aujourd’hui et que tu aimerais retenir. Note-la mot pour mot. Tu peux commencer à tout moment et sauter des jours.",
        lock: "Puis-je verrouiller mon journal ?",
        unlock: "Oui. Active le verrouillage de l’app dans les réglages. Tu peux utiliser Face ID ou Touch ID si ton appareil le permet."
    };
    const copy = {
        sv: {
            title: "Årsringar – privat dagbok för iPhone och iPad",
            description: "Skriv en rad om dagen i en digital femårsdagbok. Lägg till foton och röstklipp, läs vad du skrev samma dag tidigare år och lås dagboken med Face ID.",
            example: "Två dagar med ett år emellan",
            recent: "Vera cyklade ända till biblioteket. Jag fick springa för att hinna med.",
            older: "Vi tog av stödhjulen på Veras cykel. Jag fick lova att inte släppa taget.",
            guide: "Så fungerar en femårsdagbok",
            how: "I en femårsdagbok har varje datum en egen sida. Årsringar fungerar likadant. Skriv en rad i dag så ser du den under din nya anteckning när du öppnar dagboken på samma datum nästa år.",
            start: "Hur börjar jag skriva dagbok?",
            prompt: "Vad sa någon i dag som du vill minnas? Skriv ner det ord för ord. Du kan börja vilken dag som helst och behöver inte skriva varje dag.",
            lock: "Kan jag låsa dagboken?",
            unlock: "Ja. Slå på applåset i inställningarna. Du kan använda Face ID eller Touch ID om din enhet har stöd för det."
        },
        en: english,
        "en-GB": {
            ...english,
            title: "Heartwood Diary – A five-year diary for iPhone and iPad",
            description: "Keep a private diary with photos and voice notes. Write a line a day, look back on this date in past years and lock your diary with Face ID.",
            recent: "Kit cycled all the way to the allotment. I could barely keep up.",
            older: "We took the stabilisers off Kit’s bike. He made me promise not to let go.",
            how: "A paper five-year diary gives each date a page. In Heartwood you can jot down a line and see the same date from earlier years underneath, with room for photos too.",
            start: "What can I write in my diary?",
            prompt: "Think of a conversation you had today. Which bit would you like to remember in a year’s time? Write that down, even if it’s only a sentence."
        },
        "en-AU": {
            ...english,
            title: "Heartwood Diary – Private diary app for iPhone and iPad",
            description: "Start a five-year diary with a line a day. Add a photo or a voice note, lock your journal with Face ID and see what you wrote this time last year.",
            recent: "Walked the whole beach before breakfast. Pip still stopped at the steps, waiting for a lift.",
            older: "Pip’s first trip to the beach. Had to carry her down the steps. She’s smaller than my shoe.",
            guide: "A five-year diary, one line at a time",
            how: "Write a few words about today and add a photo if you like. Open the app on this date next year and you’ll find those words and that photo below your new entry.",
            start: "How do I get started?",
            prompt: "Pick a photo from today. What was happening just outside the frame? Write a line about it. You can start midweek, midyear or after a long break."
        },
        "en-CA": {
            ...english,
            title: "Heartwood Diary – A private journal app for iPhone and iPad",
            description: "Write in a daily journal with photos and voice notes. Read your entries from the same date each year and keep your diary private with Face ID.",
            recent: "Our first breakfast on the balcony this year. A robin has moved into the planter.",
            older: "Two folding chairs, two mugs of coffee. The balcony finally feels like ours.",
            guide: "What is a five-year journal?",
            how: "In a five-year journal, each date has its own page. Open Heartwood to write about today and you’ll find your entries for this date in past years right below.",
            start: "What should I write on the first day?",
            prompt: "Where did you have your morning coffee? Who was there? Write down one detail you’d like to picture a year from now. There’s no need to fill in missed days."
        },
        da: {
            title: "Årsringe – privat dagbog til iPhone og iPad",
            description: "Skriv en linje om dagen i en digital femårsdagbog. Gem billeder og lydklip, læs dine noter fra samme dato i tidligere år, og lås dagbogen med Face ID.",
            example: "To dage med et år imellem",
            recent: "Alma cyklede hele vejen til biblioteket. Jeg måtte løbe for at følge med.",
            older: "Vi tog støttehjulene af Almas cykel. Jeg måtte love ikke at give slip.",
            guide: "Sådan fungerer en femårsdagbog",
            how: "Forestil dig en bog med én side til hver dato. Skriv en linje i dag. Når du åbner Årsringe på samme dato næste år, står linjen under dit nye notat.",
            start: "Hvordan kommer jeg i gang med at skrive dagbog?",
            prompt: "Har nogen sagt noget i dag, du gerne vil huske? Skriv det ned ord for ord. Du kan begynde når som helst og springe dage over.",
            lock: "Kan jeg låse min dagbog?",
            unlock: "Ja. Slå låsen til i appens indstillinger. Du kan bruge Face ID eller Touch ID, hvis din enhed understøtter det."
        },
        "de-DE": {
            title: "Jahresringe – Private Tagebuch-App für iPhone und iPad",
            description: "Führe ein Fünfjahrestagebuch mit Fotos und Sprachnotizen. Lies frühere Einträge zum gleichen Datum und sperre dein Tagebuch mit Face ID.",
            example: "Zwei Einträge, ein Jahr dazwischen",
            recent: "Mila ist bis zur Bücherei geradelt. Ich musste rennen, um mitzuhalten.",
            older: "Heute haben wir die Stützräder von Milas Fahrrad abgeschraubt. Ich musste versprechen, nicht loszulassen.",
            guide: "So funktioniert ein Fünfjahrestagebuch",
            how: "Stell dir ein Buch mit einer Seite für jedes Datum vor. Schreib heute eine Zeile. Wenn du Jahresringe nächstes Jahr am selben Tag öffnest, steht sie direkt unter deinem neuen Eintrag.",
            start: "Wie fange ich an, Tagebuch zu schreiben?",
            prompt: "Hat heute jemand etwas gesagt, das du dir merken möchtest? Schreib es wortwörtlich auf. Du kannst jederzeit anfangen und auch mal einen Tag auslassen.",
            lock: "Kann ich mein Tagebuch sperren?",
            unlock: "Ja. Aktiviere die App-Sperre in den Einstellungen. Je nach Gerät kannst du Face ID oder Touch ID verwenden."
        },
        "es-ES": spanish,
        "es-MX": {
            ...spanish,
            title: "Anillos del tiempo – Diario privado para iPhone y iPad",
            description: "Lleva un diario personal con fotos y notas de voz. Vuelve a leer lo que escribiste en esta fecha en años anteriores y protege tu diario con Face ID.",
            recent: "Vera llegó en bici hasta la biblioteca. Tuve que correr para seguirle el paso.",
            older: "Hoy le quitamos las rueditas a la bici de Vera. Me hizo prometer que no la iba a soltar.",
            guide: "¿Cómo se lleva un diario de cinco años?",
            how: "Piensa en una libreta con una página para cada fecha. Escribe un renglón hoy. Cuando abras tu diario en esta fecha el próximo año, lo verás debajo de tu nueva entrada.",
            prompt: "¿Qué te dijeron hoy que te gustaría recordar? Anótalo con las mismas palabras. Puedes empezar cuando quieras y saltarte días.",
            unlock: "Sí. Activa el bloqueo de la app en Configuración. Puedes usar Face ID o Touch ID si tu dispositivo es compatible."
        },
        fi: {
            title: "Vuosirenkaat – yksityinen päiväkirja iPhonelle ja iPadille",
            description: "Pidä viiden vuoden päiväkirjaa. Lisää kuvia ja äänitteitä, lue saman päivän merkintöjä aiemmilta vuosilta ja lukitse päiväkirja Face ID:llä.",
            example: "Kaksi merkintää vuoden välein",
            recent: "Aino pyöräili kirjastoon asti. Minun piti juosta, että pysyin perässä.",
            older: "Otimme apupyörät pois Ainon pyörästä. Minun piti luvata, etten päästä irti.",
            guide: "Miten viiden vuoden päiväkirja toimii?",
            how: "Kuvittele kirja, jossa on oma sivu jokaiselle päivämäärälle. Kirjoita tänään yksi rivi. Kun avaat päiväkirjan samana päivänä ensi vuonna, näet rivin uuden merkintäsi alla.",
            start: "Miten aloitan päiväkirjan kirjoittamisen?",
            prompt: "Sanoiko joku tänään jotain, minkä haluat muistaa? Kirjoita se muistiin sanasta sanaan. Voit aloittaa milloin tahansa, eikä joka päivä tarvitse kirjoittaa.",
            lock: "Voinko lukita päiväkirjan?",
            unlock: "Kyllä. Ota lukitus käyttöön sovelluksen asetuksissa. Voit käyttää Face ID:tä tai Touch ID:tä, jos laitteesi tukee sitä."
        },
        "fr-FR": french,
        "fr-CA": {
            ...french,
            title: "Bois de Cœur – Journal intime privé pour iPhone et iPad",
            description: "Écris une ligne par jour dans ton journal intime. Ajoute des photos ou des notes vocales et retrouve tes souvenirs à la même date chaque année.",
            recent: "Premier déjeuner sur le balcon cette année. Un merle a fait son nid dans la jardinière.",
            older: "Deux chaises pliantes et deux cafés. On se sent enfin chez nous sur ce balcon.",
            guide: "Qu’est-ce qu’un journal de cinq ans?",
            how: "Dans ce type de journal, chaque date a sa page. Écris quelques mots aujourd’hui. Quand tu ouvriras Bois de Cœur à la même date l’an prochain, tu les verras sous ta nouvelle note.",
            start: "Comment commencer mon journal?",
            prompt: "Où as-tu déjeuné ce matin? Avec qui? Note un détail dont tu aimerais te souvenir dans un an. Tu peux commencer n’importe quel jour.",
            lock: "Est-ce que je peux verrouiller mon journal?"
        },
        it: {
            title: "Anelli del tempo – Diario personale per iPhone e iPad",
            description: "Tieni un diario di cinque anni con foto e note vocali. Rileggi cosa hai scritto lo stesso giorno negli anni passati e proteggi il diario con Face ID.",
            example: "Due pagine a un anno di distanza",
            recent: "Oggi Emma è arrivata in bici fino alla biblioteca. Ho dovuto correre per starle dietro.",
            older: "Abbiamo tolto le rotelle alla bici di Emma. Mi ha fatto promettere di non lasciarla andare.",
            guide: "Come funziona un diario di cinque anni?",
            how: "Immagina un quaderno con una pagina per ogni data. Scrivi una riga oggi. Quando aprirai il diario lo stesso giorno dell’anno prossimo, la ritroverai sotto la nuova annotazione.",
            start: "Come si inizia a scrivere un diario?",
            prompt: "Qualcuno oggi ha detto qualcosa che vuoi ricordare? Scrivilo parola per parola. Puoi cominciare quando vuoi e saltare qualche giorno.",
            lock: "Posso bloccare il diario?",
            unlock: "Sì. Attiva il blocco nelle impostazioni dell’app. Puoi usare Face ID o Touch ID se il tuo dispositivo lo consente."
        },
        "nl-NL": {
            title: "Jaarringen – Dagboek met slot voor iPhone en iPad",
            description: "Houd een vijfjarendagboek bij met foto’s en spraakmemo’s. Lees terug wat je op deze dag in eerdere jaren schreef. Vergrendel je dagboek met Face ID.",
            example: "Twee dagen, een jaar ertussen",
            recent: "Noor fietste helemaal naar de bibliotheek. Ik moest rennen om haar bij te houden.",
            older: "De zijwieltjes van Noors fiets gehaald. Ik moest beloven dat ik haar niet los zou laten.",
            guide: "Hoe werkt een vijfjarendagboek?",
            how: "Stel je een boek voor met één bladzijde per datum. Schrijf vandaag een regel. Als je Jaarringen volgend jaar op deze dag opent, zie je die regel onder je nieuwe tekst.",
            start: "Hoe begin ik een dagboek?",
            prompt: "Zei iemand vandaag iets wat je wilt onthouden? Schrijf het woord voor woord op. Je kunt op elke datum beginnen en gerust een dag overslaan.",
            lock: "Kan ik mijn dagboek op slot doen?",
            unlock: "Ja. Zet de vergrendeling aan in de instellingen van de app. Je kunt Face ID of Touch ID gebruiken als je apparaat dat ondersteunt."
        },
        no: {
            title: "Årringer – privat dagbok for iPhone og iPad",
            description: "Skriv én linje om dagen i en digital femårsdagbok. Legg til bilder og lydklipp, les hva du skrev på samme dato tidligere år, og lås dagboken med Face ID.",
            example: "To dager med ett års mellomrom",
            recent: "Nora gikk hele veien i barnetoget. Jeg måtte løpe for å få tatt et bilde av henne.",
            older: "Nora satt på skuldrene mine og vinket til alle i barnetoget. Neste år er det hennes tur.",
            guide: "Slik fungerer en femårsdagbok",
            how: "Se for deg en bok med én side for hver dato. Skriv en linje i dag. Når du åpner Årringer på samme dato neste år, ser du den linjen under det nye notatet ditt.",
            start: "Hvordan begynner jeg å skrive dagbok?",
            prompt: "Sa noen noe i dag som du vil huske? Skriv det ned ord for ord. Du kan begynne når som helst og trenger ikke skrive hver dag.",
            lock: "Kan jeg låse dagboken?",
            unlock: "Ja. Slå på applåsen i innstillingene. Du kan bruke Face ID eller Touch ID hvis enheten din støtter det."
        },
        "pt-BR": {
            title: "Anéis do Tempo – Diário pessoal para iPhone e iPad",
            description: "Escreva uma linha por dia em um diário de cinco anos. Guarde fotos e áudios, releia suas anotações de outros anos e proteja o app com o Face ID.",
            example: "Dois registros com um ano de diferença",
            recent: "A Bia foi de bicicleta até a biblioteca. Tive que correr para acompanhar.",
            older: "Tiramos as rodinhas da bicicleta da Bia. Ela me fez prometer que eu não ia soltar.",
            guide: "Como funciona um diário de cinco anos?",
            how: "Imagine um caderno com uma página para cada data. Escreva uma linha hoje. Quando abrir o diário nesta mesma data no ano que vem, você vai ver essa linha logo abaixo do novo registro.",
            start: "Como começar a escrever um diário?",
            prompt: "O que alguém disse hoje que você gostaria de lembrar? Anote a frase do jeito que ouviu. Você pode começar a qualquer momento e não precisa escrever todos os dias.",
            lock: "Posso colocar uma senha no diário?",
            unlock: "Sim. Ative o bloqueio nas configurações do app. Você também pode usar o Face ID ou o Touch ID em dispositivos compatíveis."
        },
        "pt-PT": {
            title: "Anéis do Tempo – Diário privado para iPhone e iPad",
            description: "Mantém um diário de cinco anos no iPhone ou iPad. Junta fotografias e notas de voz, relê o que escreveste nesta data e protege o diário com Face ID.",
            example: "Duas notas com um ano de intervalo",
            recent: "A Leonor foi de bicicleta até à biblioteca. Tive de correr para a acompanhar.",
            older: "Tirámos as rodinhas da bicicleta da Leonor. Fez-me prometer que não a largava.",
            guide: "Como funciona um diário de cinco anos?",
            how: "Imagina um caderno com uma página para cada data. Escreve uma linha hoje. Quando abrires o diário neste mesmo dia, daqui a um ano, vais encontrar essa linha por baixo da nova nota.",
            start: "Como começo a escrever um diário?",
            prompt: "Alguém te disse alguma coisa hoje que queiras recordar? Escreve o que ouviste, palavra por palavra. Podes começar em qualquer altura e saltar dias.",
            lock: "Posso bloquear o diário com um código?",
            unlock: "Sim. Ativa o bloqueio nas definições da aplicação. Também podes usar o Face ID ou o Touch ID se o teu dispositivo o permitir."
        }
    };
    for (const [key, strings] of Object.entries(copy)) {
        const dates = new Intl.DateTimeFormat(key, { dateStyle: "long", timeZone: "UTC" });
        Object.assign(window.ArsringarHomeCopy[key], strings, {
            recentDate: dates.format(Date.UTC(2026, 4, 17)),
            olderDate: dates.format(Date.UTC(2025, 4, 17))
        });
    }
})();
