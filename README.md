# OSI-Frames
Kooperatives Multiplayer-Lernspiel zum OSI-Modell. Jeder Schüler ist ein Gerät
(Client, Switch, Router, DNS-Server, Webserver) und entscheidet, wie weit er einen Frame öffnet,
welche Felder er setzt und wohin er ihn sendet. Freie Rollen spielt der Computer.

Pflichtgeräte: Client 1, Switch 1, Router 1, Router 2, Switch 2, DNS-Server, Webserver (7).
Weitere Schüler werden zusätzliche Clients (bis 14).

## Funktionen
- **Anleitung** in einfacher Sprache auf der Startseite und über „❓“.
- **Lexikon 📖** mit allen Fachbegriffen, nach OSI-Schicht filterbar und durchsuchbar.
- **Sprachen** (pro Spieler): Deutsch, Englisch, Deutsch + Ukrainisch, Deutsch + Türkisch.
- **Chat** pro Raum.
- Level 1: Schichten öffnen + Ziel wählen. Level 2: zusätzlich Felder ausfüllen. Level 3: zusätzlich ARP und TCP-Handshake.

## Direkt zu einem Level
`?level=1`, `?level=2` oder `?level=3` an der Adresse stellt das Level für einen neuen Raum ein. Die Spielleitung kann es in der Lobby ändern.
So öffnen die Seiten in Heft gleich das passende Level.

## Start
- Portainer-Stack aus Git (dieses Repo, Compose-Datei `docker-compose.yml`): baut das Image bei jedem Deploy neu → http://SERVER:3020
- Docker von Hand: `docker compose up -d --build`
- Lokal: `npm install && npm start` → http://localhost:3000
- Test (Logik): `node test.js`

## Texte anpassen
- `public/i18n.js` – alle Oberflächentexte, Meldungen und die Anleitung (de, en, uk, tr).
- `public/glossary.js` – Lexikon.
- `engine.js` liefert Meldungen als Schlüssel (z. B. `{ k: 'drop', why: { k: 'field', f: 'l2.dst' } }`), der Browser übersetzt sie.
