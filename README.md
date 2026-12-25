# Das Abenteuer! 🇩🇪

Een mobile-first oefenapp voor Duitse naamvallen en bepaalde/onbepaalde lidwoorden. Werkt zonder account, server of externe bibliotheken. De voortgang blijft lokaal op elk apparaat.

## Online zetten met GitHub Pages

1. Pak het ZIP-bestand uit op je computer. Zorg dat je de bestanden `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png` en `icon-512.png` ziet. `.nojekyll` is optioneel en kan verborgen zijn.
2. Log in bij [github.com/new](https://github.com/new).
3. Maak een nieuwe repository aan, bijvoorbeeld **das-abenteuer**. Kies **Public** als je GitHub Free gebruikt. Klik op **Create repository**.
4. Gebruik **uploading an existing file** (in een lege repository), of **Add file → Upload files**. Sleep de uitgepakte bestanden naar GitHub. Upload de bestanden zelf, niet het ZIP-bestand en niet een extra buitenste map.
5. Klik op **Commit changes**. Zorg dat `index.html` in de hoofdmap van de repository staat, op de branch **main**.
6. Ga naar **Settings → Pages**.
7. Kies onder **Build and deployment → Source** voor **Deploy from a branch**. Kies vervolgens **main**, **/ (root)** en **Save**.
8. Wacht tot GitHub de publicatie heeft voltooid. Op de Pages-instellingen verschijnt de werkende URL, meestal `https://JOUW-GEBRUIKERSNAAM.github.io/das-abenteuer/`.

De officiële GitHub-handleiding: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Installeren op de telefoon

- **iPhone:** open de gepubliceerde website in Safari. Tik op Delen → Zet op beginscherm.
- **Android:** open de website in Chrome. Tik op het menu → App installeren / Toevoegen aan startscherm.
- Open de app minimaal één keer online, zodat de offline bestanden kunnen worden opgeslagen. Daarna kan de app in een geschikte browser offline worden gebruikt.
- Scores worden uitsluitend in de browser van dat apparaat opgeslagen. Bij wissen van browsergegevens of wisselen van apparaat worden scores niet automatisch meegenomen.

## Spelvormen

- **Artikel-Golfshop:** kies het juiste lidwoord in zinnen over golf en winkelen.
- **Der Detektiv:** herken de naamval van het gemarkeerde zinsdeel.
- **Grammatik-Puzzle:** vul een vakje uit het naamvallenschema aan.
- **Blitzrunde:** beantwoord zo veel mogelijk vragen binnen 60 seconden.
- **Der Endgegner:** 12 gemengde uitdagingen.
- **Stap voor stap:** eerst bedenken waarom, dan pas welke naamval, met Nederlandse vertaling.
- **Extra oefenen – Voorzetsels:** vaste voorzetsels en wisselvoorzetsels.
- **Extra oefenen – Mein, dein, kein:** de juiste uitgang per naamval.
- **Slim herhalen:** oefen eerder fout beantwoorde vragen opnieuw.

De app gebruikt de Nederlandse schoolvolgorde: 1e (onderwerp), 2e (bezit), 3e (meewerkend voorwerp), 4e (lijdend voorwerp).

Kies je level, bepaalde of onbepaalde lidwoorden, en de lengte van de ronde. Alle levels zijn vanaf het begin toegankelijk. Een afgeronde ronde met minimaal vijf beantwoorde vragen en minstens 80% correct markeert het level als voltooid.

## Updates

Vervang gewijzigde bestanden in dezelfde GitHub-repository en commit ze. De publicatie werkt automatisch bij. Wijzig ook de cacheversie in `sw.js` als je offline bestanden vernieuwt.

## Lokaal oefenen

Open `index.html` op een computer rechtstreeks in een browser. Installatie op het beginscherm en service-worker-offline caching vereisen HTTPS (of localhost). De app zelf gebruikt geen externe afbeeldingen, fonts of scripts. PWA-installatie kan per browser en toestel verschillen.
