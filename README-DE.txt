A.F.A. — iPhone PWA
===================

WAS ENTHALTEN IST
- A.F.A.-Oberfläche als installierbare Web-App (PWA)
- Home-Bildschirm-Symbol und Standalone-Modus
- Mikrofon über die Sprach-API des Browsers, sofern iOS/Safari sie anbietet
- iPhone-Tastatur-Diktat als Alternative
- Deutsche Sprachausgabe
- Kamera-Ansicht und Bildaufnahme
- Sicherer Server-Endpunkt als Proxy zum Claude/Anthropic-Backend

WICHTIG
Diese App kann nicht direkt aus einer HTML-Datei als iPhone-App installiert werden.
Sie muss auf einer HTTPS-Adresse gehostet werden. Danach:
1. Die HTTPS-Adresse in Safari auf dem iPhone öffnen.
2. Teilen antippen.
3. „Zum Home-Bildschirm“ wählen.
4. „Als Web-App öffnen“ aktivieren, falls angezeigt, und hinzufügen.

KI-BACKEND EINRICHTEN
Der Browser enthält absichtlich keinen API-Schlüssel. Ein API-Schlüssel darf niemals
in index.html oder im iPhone-Frontend gespeichert werden. Das Backend erwartet
ANTHROPIC_API_KEY als Server-Umgebungsvariable. Ein Erwachsener/Administrator sollte
die Abrechnung, Berechtigungen und den Schlüssel verwalten.

Lokal starten (Entwicklung):
  npm install
  ANTHROPIC_API_KEY=... npm start

Dann über HTTPS bereitstellen. Für iPhone-Mikrofon und Kamera ist HTTPS erforderlich
(außer localhost für lokale Entwicklung). Auf iOS hängt die kontinuierliche
Spracherkennung von der Safari-/iOS-Version ab. Wenn sie nicht verfügbar ist,
kann das Diktiermikrofon der iPhone-Tastatur verwendet werden.

OFFLINE
Die Oberfläche wird teilweise zwischengespeichert. KI-Anfragen benötigen Internet
und einen eingerichteten Server.
