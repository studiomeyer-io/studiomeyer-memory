# StudioMeyer Memory

[English](README.md) · [KI verbinden](https://studiomeyer.io/de/services/memory#connect) · [Whitepaper](https://studiomeyer.io/de/services/memory/whitepaper) · [PDF](https://studiomeyer.io/whitepapers/memory.pdf)

Speichere eine Projektentscheidung in einem KI-Assistenten und finde sie in einem anderen wieder. StudioMeyer Memory hält Fakten, frühere Fassungen und ihre Verbindungen in einem gemeinsamen Wissensgraphen fest.

## Welche Variante passt?

StudioMeyer Memory ist der gehostete Dienst für mehrere Geräte und Agenten mit demselben Konto. Für ein einzelnes Gerät gibt es [local-memory-mcp](https://github.com/studiomeyer-io/local-memory-mcp), einen lokalen MCP-Server mit SQLite und MIT-Lizenz. Beide Produkte haben getrennte Datenspeicher.

## Deine KI verbinden

Die öffentliche Schnittstelle nutzt Streamable HTTP mit OAuth 2.1 oder API-Schlüssel. Melde dich mit Google, GitHub, Discord oder per E-Mail an. Bei der Anmeldung per E-Mail kannst du den Link öffnen oder den achtstelligen Code eingeben.

```text
https://memory.studiomeyer.io/mcp-base
```

Client und Server handeln die Protokollversion beim Verbindungsaufbau aus. Die Angaben für die automatische Erkennung der Anmeldung findet der Client unter `.well-known/oauth-protected-resource` (RFC 9728). Getestet haben wir den Zugang mit Claude Desktop, Claude Code, Cursor, GitHub Copilot Chat in VS Code, Goose, Postman MCP Client und MCPJam.

Das Profil `kern` ist der empfohlene Einstieg und steht auch mit Free zur Verfügung. Welche Werkzeuge deine KI sieht, hängt von Profil, Berechtigungen und MCP-App-Unterstützung ab. Mit `tools/list` kannst du die tatsächlich verfügbaren Werkzeuge abrufen.

| Profil | Serveradresse | Ohne MCP Apps | Mit MCP Apps |
| --- | --- | ---: | ---: |
| `kern` | `https://memory.studiomeyer.io/mcp-base` | 10 | 12 |
| `pflege` | `https://memory.studiomeyer.io/mcp?profile=pflege` | 18 | 20 |
| `admin` | `https://memory.studiomeyer.io/mcp` | 56 | 56 |
| `directory` | `https://memory.studiomeyer.io/mcp-directory` | 4 | 4 |

`kern` dient zum Finden, Speichern und Korrigieren von Fakten. Für die Pflege von Wissen und früheren Fassungen gibt es `pflege`. `/mcp` ist der vollständige Admin-Katalog und dient auch bestehenden Integrationen. Die Profilwahl erweitert deine Rechte nicht.

### Claude Desktop / Cowork

Öffne in den Einstellungen die Connectors und füge einen eigenen Connector mit der öffentlichen Serveradresse hinzu.

### Claude Code

```bash
claude mcp add --scope user --transport http memory https://memory.studiomeyer.io/mcp-base
```

Der Befehl fügt Memory für dein Benutzerkonto hinzu. Beim ersten Zugriff öffnet Claude Code die Anmeldung im Browser und speichert danach das Refresh-Token lokal.

### Cursor

Füge in den MCP-Einstellungen einen HTTP-Server mit der öffentlichen Serveradresse hinzu und melde dich im Browser an.

### Grok Bot

Sende diesen Prompt und öffne die Anmeldekarte im Chat.

> Verbinde StudioMeyer Memory für mich unter https://memory.studiomeyer.io/mcp-base und lies nach der Anmeldung den nex_guide.

### ChatGPT

Dein Workspace muss eigene MCP-Server erlauben. Öffne im Web die Plugins, füge einen eigenen MCP-Server hinzu und verwende die öffentliche Serveradresse. Wähle OAuth, prüfe die angeforderten Rechte und melde dich an. Schau anschließend nach, welche Werkzeuge in deinem Chat verfügbar sind.

### Andere Clients mit lokaler Bridge

```bash
npx mcp-remote https://memory.studiomeyer.io/mcp-base
```

## n8n

Der Community Node [`n8n-nodes-studiomeyer-memory`](https://github.com/studiomeyer-io/n8n-nodes-studiomeyer-memory) steht unter der MIT-Lizenz. Im Workflow-Editor wählst du zuerst den Bereich und dann die gewünschte Aktion.

| Resource | Operations |
| --- | --- |
| **Memory** | Search, Recall, Learn, Decide |
| **Entity** | Create, Observe, Search, Relate, Open |
| **Session** | Start, End, Recall Timeline |
| **Insight** | Synthesize, Reflect, Proactive Briefing |

Hinterlege in n8n einen API-Schlüssel für MCP oder ein bereits ausgestelltes OAuth-Zugriffstoken. Der Node sendet den Wert als Bearer-Token an `/mcp`. Er öffnet und schließt die Verbindung bei jeder Ausführung.

Die [Vorlagen für n8n](https://github.com/studiomeyer-io/n8n-templates) zeigen vollständige Abläufe. Sie enthalten Beispiele, wie sich eingehende Webhooks prüfen, doppelte Aufrufe erkennen und Fehler protokollieren lassen. Prüfe vor dem Einsatz, welche Dienste und Zugangsdaten deine Vorlage benötigt.

- **Telefonassistent, der frühere Gespräche kennt.** Nach einem Anruf startet Vapi oder Retell über einen Webhook den Workflow. Anhand der Rufnummer sucht er frühere Gespräche und Vorlieben und kann neue Angaben speichern. Die Signaturprüfung für den Webhook ist optional. Richte sie vor dem Einsatz beim Anbieter und im Workflow ein.
- **Support-Bot mit Ticket-Verlauf.** Bei einer Anfrage über Telegram sucht der Bot anhand der E-Mail-Adresse oder Nutzerkennung nach früheren Anfragen. Er kann nachfragen, ob die letzte Lösung noch hilft, und die neue Lösung als Erfahrung festhalten. Fällt das Sprachmodell aus, sendet er eine vorbereitete Antwort und protokolliert den Fehler.
- **Persönlicher Assistent.** Du schreibst dem Bot bei Telegram „/note Am Donnerstag mit dem Team die Besetzung für Freitag klären.“ Später kannst du nachfragen, was du am Donnerstag ansprechen wolltest.
- **Wiederkehrende Gäste.** Zwei Vorlagen erkennen Stammgäste eines Restaurants und Besucher, die über einen Web-Chat zurückkommen.
- **Anfragen bewerten und in Pipedrive anlegen.** Ein Formular nimmt die Angaben auf, ein Sprachmodell wertet sie aus. Der Workflow speichert die Bewertung in Memory und legt in Pipedrive einen Vorgang an.
- **Besprechungen über mehrere Termine verfolgen.** Am Ende einer Besprechung startet ein Webhook von Fathom, Otter oder Granola den Workflow. Er sucht nach früheren Treffen mit demselben Teilnehmerkreis, hält die nächsten Schritte fest und kann eine Zusammenfassung in Slack veröffentlichen.
- **Umzug aus Mem0 oder Zep.** Der Workflow übernimmt Daten in Gruppen und legt Entities, Fakten und Erfahrungen in Memory an. Beziehungen kannst du anschließend ergänzen.

## Team einrichten

**Was du teilst.** Wenn du den Teamtarif kaufst, teilst du dein Memory mit dem Team. Alle Mitglieder können auch lesen, was du vorher gespeichert hast. Die persönlichen Konten der eingeladenen Personen bleiben getrennt.

1. **Einladen.** Als Inhaber belegst du einen der fünf Plätze. Öffne im Portal unter Memory „[Team und Einladungen](https://studiomeyer.io/de/portal/memory/team)“. Dort kannst du bis zu vier weitere Personen per E-Mail einladen. Ausstehende Einladungen belegen ebenfalls einen Platz.
2. **Rolle wählen.** Mit „Leser“ erlaubst du nur das Lesen des Teamwissens. Mit „Bearbeiter“ darf die Person lesen und schreiben.
3. **Einladung annehmen.** Als eingeladene Person hast du sieben Tage Zeit. Melde dich im Portal mit der E-Mail-Adresse an, an die die Einladung ging. Bestätige die Adresse und nimm die Einladung unter „Team und Einladungen“ an.
4. **KI-App verbinden.** Füge `https://memory.studiomeyer.io/mcp-base` in deiner KI-App als MCP-Server hinzu. Nutzt du dort schon dein persönliches Memory, stelle die Verbindung bei Bedarf neu her. Melde dich mit genau derselben E-Mail-Adresse an und wähle das Team aus.

Ein Rollenwechsel trennt die Verbindung zum Team. Das Mitglied muss Memory in der KI-App neu verbinden. Entfernst du eine Person, verliert sie den Zugriff auf das Teamwissen.

## Im Alltag nutzen

- Wissen aus mehreren Projekten finden, auch wenn die Suchbegriffe von der gespeicherten Formulierung abweichen.
- Personen, Werkzeuge, Projekte und Konzepte mit Fakten und gerichteten Beziehungen im Wissensgraphen verbinden.
- Änderungen mit Gültigkeitszeit und Vorgeschichte nachvollziehen. Widersprüche lassen sich prüfen und veraltete Fakten gezielt korrigieren.
- Entscheidungen und Erfahrungen über Sitzungen und mehrere Agenten hinweg wiederfinden.

Probiere zum Beispiel „Welche Entscheidungen haben wir beim letzten Projektstart getroffen? Nenne die Quellen und zeige mir, ob etwas inzwischen geändert wurde.“

Verwende `nex_guide` für die Themen `writing` und `transfer`, sofern das Werkzeug in deinem Profil verfügbar ist. Für Details zu Sitzungen, Lesemodus und Korrekturen siehe die [englische Referenz](README.md#sessions-reads-and-corrections).

## REST-API und Beispiele

Im [Memory-Portal](https://studiomeyer.io/de/portal/memory) kannst du einen API-Schlüssel erstellen. Sende ihn bei REST-Anfragen als Bearer-Token. Die [öffentliche OpenAPI-Beschreibung](https://memory.studiomeyer.io/openapi.json), die [API-Referenz](openapi.yaml), die Postman-Sammlung und die [Client-Beispiele](examples/README.md) helfen bei eigenen Integrationen.

```bash
# Suchen
curl -X POST -H "Authorization: Bearer ${API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{"query":"Projektstart Atlas","limit":5}' \
  https://memory.studiomeyer.io/api/search

# Eine Erfahrung speichern
curl -X POST -H "Authorization: Bearer ${API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{"category":"pattern","content":"Vor dem Start die Schicht prüfen."}' \
  https://memory.studiomeyer.io/api/learn

# Eine Entscheidung festhalten
curl -X POST -H "Authorization: Bearer ${API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{"title":"Atlas","decision":"Start am Freitag","reasoning":"Support besetzt"}' \
  https://memory.studiomeyer.io/api/decide
```

Die beiden letzten Aufrufe schreiben Daten. Bei `POST /api/entity` enthält `observationResults` für jeden eingereichten Fakt das Ergebnis. `decisionReferences` nennt gegebenenfalls die erkannten Entscheidungsverweise.

Im Portal oder über `POST /api/import` lassen sich ausgewählte Chat-Exporte importieren. Die Vorschau hilft dir beim Prüfen, bevor du Wissen übernimmst. Welche Import- und KI-Funktionen zur Verfügung stehen, hängt von deinem Tarif ab.

## Whitepaper

[Deutsche Langfassung](https://studiomeyer.io/de/services/memory/whitepaper) · [PDF](https://studiomeyer.io/whitepapers/memory.pdf) · [Englische Zusammenfassung](https://studiomeyer.io/en/services/memory/whitepaper)

Das Whitepaper erklärt den Wissensgraphen, die zeitliche Gültigkeit von Fakten und die Messungen mit BEAM 100K und LongMemEval-S samt Methodik. Die Ergebnisse beziehen sich auf die beschriebenen Testaufbauten.

## Screenshots

![Memory Produktübersicht](assets/screenshots/memory-product-overview.png)

![Wissensgraph](assets/screenshots/memory-knowledge-graph-demo.png)

![MCP-Verbindung](assets/screenshots/memory-mcp-quick-connect.png)

## Hosting und Datenschutz

Der gehostete Dienst nutzt HTTPS und speichert Daten in PostgreSQL bei Hetzner in Nürnberg, Deutschland. Die Anwendung und PostgreSQL Row Level Security begrenzen den Zugriff auf das jeweilige Konto. Embeddings und optionale KI-Funktionen können Inhalte an konfigurierte Modellanbieter außerhalb der EU übermitteln. Siehe die [Datenschutzerklärung](https://studiomeyer.io/de/privacy).

**Verbrauch.** Importierte Einträge und Fakten zählen zum Speicher deines Kontos, archivierte Erfahrungen zählen beim Limit für aktive Erfahrungen nicht mit. Alle Clients desselben Kontos teilen sich das Anfragelimit. Auch der Verbindungsaufbau und der Abruf der Werkzeugliste zählen mit.

**Export.** Im Portal kannst du deine Kontodaten als JSON exportieren. Die Datei enthält auch archivierte Erfahrungen und frühere Fassungen, aber keine Zugangsschlüssel und Anmeldetokens. `GET /api/export` liefert dagegen nur eine begrenzte Momentaufnahme als Markdown: Texte können gekürzt sein, archivierte Erfahrungen fehlen.

**Löschung.** Das Deaktivieren eines Kontos sperrt den Zugriff. Für die Löschung der Daten ist ein eigener Schritt nötig. Auch nach der Löschung können Sicherungen bis zu ihrer turnusmäßigen Ersetzung noch Daten enthalten.

Die aktuellen Tarife und Grenzen findest du auf der [Produktseite](https://studiomeyer.io/de/services/memory) und im [Produktmanifest](product-manifest.json).

## Über das Projekt

[StudioMeyer](https://studiomeyer.io) betreibt den gehosteten Dienst. Für die Dokumentation und Beispiele in diesem Repository gilt die [MIT-Lizenz](LICENSE).

[Änderungen](CHANGELOG.md) · [Weitere Connectoren](ECOSYSTEM.md) · [MCP-Registry](server.json) · [Sicherheit melden](SECURITY.md)
