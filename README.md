# Wichteln – Secret Santa

**Deutsch** | [English](README.en.md) | [Español](README.es.md)

Eine Webanwendung zur Organisation von Wichtelaktionen. Ein Administrator erstellt eine Gruppe und teilt mit jeder teilnehmenden Person einen privaten Link. Über diesen Link kann die jeweilige Person ihre persönliche Wichtel-Zuordnung ansehen – ohne Registrierung oder Benutzerkonto.

**Live-Demo:** [Wichteln öffnen](https://d3w1mqtvafqb1b.cloudfront.net/)

## Funktionen

### Für Administratoren
- Wichtelgruppen erstellen und die zufällige Zuordnung automatisch durchführen lassen.
- Sicherstellen, dass niemand sich selbst zugeordnet wird.
- Persönliche Teilnehmerlinks direkt aus der Verwaltungsoberfläche teilen (insbesondere für Mobilgeräte).
- Die UID jedes Teilnehmers einsehen, um persönliche Links bei Bedarf erneut zu teilen.
- Prüfen, ob Teilnehmende ihre Zuordnung bereits angesehen haben.
- Eine Wichtelgruppe löschen.

Der Administrator meldet sich mit einem zentral konfigurierten Passwort an. Es gibt keine individuellen Administratorkonten.

### Für Teilnehmende
- Über einen persönlichen Link auf die eigene Zuordnung zugreifen.
- Sehen, welcher Person ein Geschenk gemacht werden soll.
- Ohne Registrierung oder Anmeldung teilnehmen.

Der persönliche Link enthält eine UID, die zur Identifizierung des Teilnehmers verwendet wird. Behandle diesen Link daher vertraulich und teile ihn nur mit der vorgesehenen Person.

## Screenshots

Die folgenden vier Bilder können im Verzeichnis `docs/screenshots/` abgelegt werden:

| Ansicht | Datei |
|---|---|
| Startseite | `docs/screenshots/01-startseite.png` |
| Administrator-Anmeldung | `docs/screenshots/02-admin-login.png` |
| Verwaltungsübersicht | `docs/screenshots/03-admin-dashboard.png` |
| Persönliche Zuordnung | `docs/screenshots/04-zuordnung.png` |

<!-- Ersetze die Dateinamen bei Bedarf und entferne die Kommentare, sobald die Screenshots hinzugefügt wurden. -->
![Startseite](docs/screenshots/01-startseite.png)
![Administrator-Anmeldung](docs/screenshots/02-admin-login.png)
![Verwaltungsübersicht](docs/screenshots/03-admin-dashboard.png)
![Persönliche Zuordnung](docs/screenshots/04-zuordnung.png)

## Technologie-Stack

### Frontend
- React mit TypeScript
- Vite
- Tailwind CSS
- React Router
- Sass, HTML5 und CSS3

### Backend und Infrastruktur
- Node.js mit TypeScript
- PostgreSQL 15
- Docker und Docker Compose
- AWS Elastic Beanstalk (EC2-Instanz)
- AWS CloudFront für die HTTPS-Bereitstellung
- CORS
- Session-Cookies für den Administratorbereich

## Projektstruktur

```text
.
├── .ebextensions/             # Konfiguration für AWS Elastic Beanstalk
├── backend/
│   ├── api/
│   └── src/
│       ├── admin/             # Administrator-Endpunkte und Geschäftslogik
│       ├── invisible/         # Wichtelgruppen und Teilnehmerzuordnungen
│       ├── middleware/
│       └── utils/
├── db/                        # PostgreSQL-Schema
├── db-init/                   # SQL-Skripte zur Datenbankinitialisierung
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── locales/           # Übersetzungen
│       ├── pages/
│       ├── services/
│       └── styles/
├── docker-compose.yml
├── .env.example               # Beispiel für die Umgebungsvariablen
└── README.md
```

## Voraussetzungen

Für die lokale Entwicklung werden benötigt:

- [Docker](https://www.docker.com/get-started/)
- [Docker Compose](https://docs.docker.com/compose/)

## Lokale Installation und Start

1. Repository klonen:

   ```bash
   git clone https://github.com/adriagomez-syntax/amigo-invisible.git
   cd amigo-invisible
   ```

2. Umgebungsdatei erstellen:

   ```bash
   cp .env.example .env
   ```

3. Die Werte in `.env` entsprechend der lokalen Umgebung konfigurieren. Verwende für die Administrator-Anmeldung den in der Beispielkonfiguration vorgesehenen Passwort-Hash und trage keine echten Zugangsdaten in das Repository ein.

4. Alle Dienste mit Docker Compose bauen und starten:

   ```bash
   docker compose up --build
   ```

5. Die Anwendung über die lokal konfigurierte Frontend-Adresse öffnen. Die verwendeten Ports und URLs sind in `.env.example` beziehungsweise `docker-compose.yml` definiert.

Zum Beenden:

```bash
docker compose down
```

Um Container und Netzwerk zu entfernen und gleichzeitig das persistente Datenbank-Volume zu löschen:

```bash
docker compose down -v
```

**Achtung:** `docker compose down -v` löscht auch die im Docker-Volume gespeicherten Datenbankdaten.

## Umgebungsvariablen

Die benötigten Variablen und Beispielwerte sind in [`.env.example`](.env.example) dokumentiert. Erstelle daraus deine lokale `.env`-Datei und passe die Werte an deine Umgebung an.

Die `.env`-Datei enthält möglicherweise sensible Konfigurationswerte. Sie darf nicht in Git eingecheckt oder öffentlich geteilt werden. Zugangsdaten und produktive Secrets sollten ausschließlich über eine sichere Konfigurationsverwaltung bereitgestellt werden.

## Datenmodell

Die PostgreSQL-Datenbank verwendet zwei zentrale Tabellen:

- `invisible_groups`: speichert die erstellten Wichtelgruppen.
- `invisible_participants`: speichert die Teilnehmer einer Gruppe, deren Zuordnung sowie den Status, ob die Zuordnung bereits angesehen wurde.

Die Teilnehmer sind über UUIDs identifizierbar. Beim Löschen einer Gruppe werden die zugehörigen Teilnehmerdatensätze aufgrund der Fremdschlüsselbeziehung mit `ON DELETE CASCADE` ebenfalls gelöscht.

## Bereitstellung

Die produktive Anwendung wird auf AWS bereitgestellt:

- **AWS Elastic Beanstalk** verwaltet die Anwendungsumgebung auf einer EC2-Instanz.
- **AWS CloudFront** stellt den öffentlichen HTTPS-Zugang bereit.

**Produktive Anwendung:** [https://d3w1mqtvafqb1b.cloudfront.net/](https://d3w1mqtvafqb1b.cloudfront.net/)

## Sicherheit und Datenschutz

- Teilnehmende benötigen kein Benutzerkonto. Der persönliche UID-Link dient als Zugriff auf ihre Zuordnung.
- Persönliche Teilnehmerlinks sollten wie vertrauliche Zugangsdaten behandelt und nicht öffentlich geteilt werden.
- Der Administratorbereich verwendet Session-Cookies und ein zentral konfiguriertes Passwort.
- Konfigurationsdateien mit Secrets, insbesondere `.env`, dürfen nicht committet werden.

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Weitere Informationen findest du in der Datei [`LICENSE`](LICENSE).

---

[English version](README.en.md) · [Versión en español](README.es.md)
