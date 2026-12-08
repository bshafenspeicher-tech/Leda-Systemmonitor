# LEDA Systemmonitor V4 – Installation (08.12.2026)

## Inhalt
- Eine gemeinsame Websites-Kachel mit 5 Einzelprüfungen, dazu 3 Buchungsstrecken.
- TSE 1 Verwaltungsserver, TSE 2 Hotelserver und Outlook Mail (alle zunächst manuell, standardmäßig grün).
- Snackautomaten und efsta ausgeschlossen.
- Ein Administrator kann mit dem Bearbeitungscode Statusmeldungen ändern; andere sehen nur die Übersicht.
- Systeme mit tatsächlicher Live-Anbindung haben keinen Status-ändern-Knopf.
- Statusmeldungen werden mit Netlify Blobs zentral gespeichert; Dashboard fragt alle 30 Sekunden nach Änderungen.

## Netlify-Schritte
1. ZIP `LEDA-Systemmonitor-V4-Netlify.zip` entpacken. Gesamten **Inhalt des Projektordners** in ein GitHub-Repository laden.
2. In https://app.netlify.com/ das bestehende Projekt `dashing-tartufo-21274d` öffnen und das Repository über Project configuration / Build & deploy / Continuous deployment verknüpfen. Bestehende Projekt-URL beibehalten.
3. Unter Environment variables die Variable `LEDA_EDIT_KEY` (Scope Functions) mit einem langen nur dir bekannten Passwort setzen (mindestens 12, besser 24+ zufällige Zeichen), anschließend neues Deployment starten. Nie in öffentliche Dateien eintragen.
4. Netlify-Konfiguration: Build command leer, Publish directory `.`, Functions directory `netlify/functions` (bereits in netlify.toml).
5. Prüfen: `/.netlify/functions/status` und `/.netlify/functions/manual` müssen JSON zurückgeben. Im Dashboard `Administrator anmelden` wählen, Code eingeben und eine manuelle Meldung speichern. Gegenprobe im privaten Browserfenster.
6. Die separate ZIP `LEDA-Teams-App-V4.zip` UNENTPACKT in Teams über Apps → Apps verwalten → Benutzerdefinierte App hochladen laden und deinem Team als Reiter hinzufügen. Falls die Richtlinie das blockiert, IT/Teams-Administrator einschalten.

## Grenzen
- Microsoft Teams stellt nur die Oberfläche bereit und ist **keine** Schreibschutz- oder Anmeldesicherheit. Der Admin-Code wird serverseitig geprüft; wer ihn kennt, kann schreiben. Für echte Benutzeridentität: Microsoft Entra ID / SSO nachrüsten.
- Die öffentliche Netlify-URL ist für jeden mit dem Link lesbar. Keine vertraulichen internen Notizen oder Gästedaten erfassen. Für Zugriff ausschließlich per Firmenkonto ist zusätzlich Entra-/Netlify-Schutz erforderlich.
- Der grüne Standardstatus manueller Systeme bedeutet **nicht live geprüft**, nicht garantierte Erreichbarkeit.
- Outlook-Mail-Status, TSE 1 und TSE 2 werden **nicht aktiv getestet**. Echte TSE-Prüfung benötigt erreichbare, abgesicherte eigene Monitoring-Endpunkte/VPN-Agent. Microsoft 365 Gesundheitsdaten benötigen geeignete Authentifizierung/API-Berechtigung.
- Alle 30 Sekunden bei geöffnetem Dashboard: synchronisierte manuelle Einträge (Polling). Alle 5 Minuten bei geöffnetem Dashboard: Live-Prüfungen. Nicht bei geschlossenem Dashboard und keine automatischen Teams-Alarmmeldungen.
- Fünf Websites in einer Kachel: Einzelprüfung weiterhin separat; Website-Übersicht filtert nach Hotel plus Unternehmensseiten. Buchungsstrecken sind separate Kacheln.
- Eine erfolgreiche HTTP-Prüfung garantiert keine funktionierende Buchung oder Schnittstelle.
- Änderungen an bestehenden manuellen Meldungen älterer Versionen werden ggf. nicht übernommen, falls der Speicher vorher auf anderem Store eingerichtet wurde.
