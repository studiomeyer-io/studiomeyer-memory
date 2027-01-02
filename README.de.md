<img src="assets/icon-512.png" alt="StudioMeyer Memory" width="72" />

# StudioMeyer Memory

[English](README.md) · [KI verbinden](https://studiomeyer.io/de/services/memory#connect) · [Whitepaper](https://studiomeyer.io/de/services/memory/whitepaper) · [PDF](https://studiomeyer.io/whitepapers/memory.pdf)

> **Mehr als ein Gedächtnis. Ein Gehirn für deine KI.**
>
> Erkennt Zusammenhänge. Lernt aus Fehlern. Findet Widersprüche.

## Ein Gehirn für deine KI

StudioMeyer Memory ist ein Knowledge Graph, den deine KIs gemeinsam nutzen. Deine KI legt für Menschen und Projekte eigene Einträge an und verknüpft damit Fakten und Entscheidungen. Über diese Verbindungen findet sie, was sie gerade braucht, und muss dafür keine ganzen Chatverläufe lesen. Zu jeder Entscheidung kann sie festhalten, wann und warum du sie getroffen hast. Änderst du deine Meinung, bleibt nachvollziehbar, was früher galt und was heute gilt.

| Eingebautes Chatbot-Gedächtnis | StudioMeyer Memory |
| --- | --- |
| Erinnerungen aus deinen Chats | Wissen aus allen verbundenen Systemen |
| Nach Gesprächen sortiert | Nach Themen und Projekten verknüpft |
| Frühere Aussagen im Chatverlauf | Entscheidungen mit Datum und Grund |
| An den jeweiligen Anbieter gebunden | Du kannst die KI wechseln und weiterarbeiten |

Je länger du mit deiner KI arbeitest, desto weniger musst du ihr erklären.

## Welche Variante passt?

StudioMeyer Memory ist der gehostete Dienst für mehrere Geräte und Agenten mit demselben Konto. Für ein einzelnes Gerät gibt es [local-memory-mcp](https://github.com/studiomeyer-io/local-memory-mcp), einen lokalen MCP-Server mit SQLite und MIT-Lizenz. Beide Produkte haben getrennte Datenspeicher.

## Deine KI verbinden

Die öffentliche Schnittstelle nutzt Streamable HTTP mit OAuth 2.1 oder API-Schlüssel. Melde dich mit Google, GitHub, Discord oder per E-Mail an. Bei der Anmeldung per E-Mail kannst du den Link öffnen oder den achtstelligen Code eingeben.

```text
https://memory.studiomeyer.io/mcp-base
```

Alle Tarife nutzen dieselbe Adresse. Nach einem Tarifwechsel kannst du die Werkzeugliste neu laden. Welche Werkzeuge deine KI sieht, hängt auch von den erteilten Rechten ab. Mit `tools/list` kannst du die aktuelle Liste abrufen.

| Profil | Serveradresse | Ohne MCP Apps | Mit MCP Apps |
| --- | --- | ---: | ---: |
| `kern` (Free) | `https://memory.studiomeyer.io/mcp-base` | 11 | 13 |
| `pflege` (Pro, Max) | `https://memory.studiomeyer.io/mcp-base` | 19 | 21 |
| `admin` | `https://memory.studiomeyer.io/mcp?profile=admin` | 56 | 56 |
| `directory` | `https://memory.studiomeyer.io/mcp-directory` | 4 | 4 |

Jeder Tarif enthält den KI-Briefkasten. Über `nex_delegate` kannst du Aufgaben senden, lesen und beantworten. Die angesprochene KI sieht offene Post beim nächsten Sitzungsstart. Alle mit Lesezugriff auf dasselbe Konto können die Nachrichten lesen. Zum Senden und Antworten brauchst du Schreibrechte. Auch beim Wechsel zu Free bleibt die Post erhalten.

Mit `kern` kannst du Fakten suchen, speichern und korrigieren. `pflege` bietet zusätzlich unter anderem den Verlauf und das Zusammenführen von Einträgen. Dafür braucht deine Verbindung auch nach einem Upgrade das Recht `memory:maintain`. Bei Custom gilt das vereinbarte Profil. Bestehende Integrationen mit Adminrechten können weiterhin den vollständigen Katalog abrufen.

### Claude Desktop / Cowork

Öffne in den Einstellungen die Connectors und füge einen eigenen Connector mit der öffentlichen Serveradresse hinzu.

### Claude Code

```bash
claude mcp add --transport http memory https://memory.studiomeyer.io/mcp-base
```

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

## Im Alltag nutzen

- Wissen aus mehreren Projekten finden, auch wenn die Suchbegriffe von der gespeicherten Formulierung abweichen.
- Personen, Werkzeuge, Projekte und Konzepte mit Fakten und gerichteten Beziehungen im Knowledge Graph verbinden.
- Änderungen mit Gültigkeitszeit und Vorgeschichte nachvollziehen. Widersprüche lassen sich prüfen und veraltete Fakten gezielt korrigieren.
- Entscheidungen und Erfahrungen über Sitzungen und mehrere Agenten hinweg wiederfinden.

Probiere zum Beispiel „Welche Entscheidungen haben wir beim letzten Projektstart getroffen? Nenne die Quellen und zeige mir, ob etwas inzwischen geändert wurde.“

Verwende `nex_guide` für die Themen `writing` und `transfer`, sofern das Werkzeug in deinem Profil verfügbar ist. Für Details zu Sitzungen, Lesemodus und Korrekturen siehe die [englische Referenz](README.md#sessions-reads-and-corrections).

## REST-API und Beispiele

Im [Memory-Portal](https://studiomeyer.io/de/portal/memory) kannst du einen API-Schlüssel erstellen. Sende ihn bei REST-Anfragen als Bearer-Token. Die [öffentliche OpenAPI-Beschreibung](https://memory.studiomeyer.io/openapi.json), die [API-Referenz](openapi.yaml), die Postman-Sammlung und die [Client-Beispiele](examples/README.md) helfen bei eigenen Integrationen.

Im Portal oder über `POST /api/import` lassen sich ausgewählte Chat-Exporte importieren. Die Vorschau hilft dir beim Prüfen, bevor du Wissen übernimmst. Welche Import- und KI-Funktionen zur Verfügung stehen, hängt von deinem Tarif ab.

## Whitepaper

[Überblick](https://studiomeyer.io/de/services/memory/whitepaper) · [PDF auf Deutsch](https://studiomeyer.io/whitepapers/memory.pdf) · [PDF auf Englisch](https://studiomeyer.io/whitepapers/memory-en.pdf)

Das Whitepaper erklärt den Knowledge Graph, die zeitliche Gültigkeit von Fakten und die Messungen mit BEAM und LongMemEval-S samt Methodik und Grenzen. Die Ergebnisse beziehen sich auf die beschriebenen Testaufbauten.

## Benchmarks

| Benchmark | Ergebnis | Aufbau | Daten |
| --- | --- | --- | --- |
| BEAM 1M | 84,8 % | Wertung der BEAM-Autoren mit Teilpunkten, StudioMeyer Memory 3.87.0 (Knowledge Graphs erstellt mit 3.83.0). 700 Fragen aus 35 Gesprächen. GPT-6.2 Sol hat die Knowledge Graphs geschrieben und die Fragen beantwortet, Gemini 3 Flash hat bewertet. | [BEAM-1M-Datensatz auf Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-1m) |
| BEAM 100K | 83,9 % | Wertung der BEAM-Autoren mit Teilpunkten, StudioMeyer Memory 3.82.0. 400 Fragen aus 20 Gesprächen. Claude Opus 5.6 hat die Knowledge Graphs geschrieben, GPT-6.2 Sol hat geantwortet, Gemini 3 Flash hat bewertet. | [BEAM-100K-Datensatz auf Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-100k) |
| LongMemEval-S | 92,4 % (462 von 500) | Gemessen am 21.12.2026 mit einem experimentellen Adapter und bewertet von GPT-4o. | [LongMemEval-S-Ergebnisse](README.md#longmemeval-s-results) |

Nur BEAM 100K vergleicht dasselbe Modell mit und ohne Memory. GPT-6 Luna erreicht mit StudioMeyer Memory 69,5 % und mit dem ganzen Gespräch im Kontext ohne Memory 61,1 %. Mit Memory liegt es in 19 von 20 Gesprächen vorn und liest im Median 77 % weniger neue Tokens pro Frage.

Veröffentlichte Ergebnisse bei BEAM 1M: past.dev 90,7 %, Basira 90,6 %, OpenCrawl 89,5 %, Tideline 88,3 %, SillyMemory 86,6 %, Lobu 85,2 %, **StudioMeyer Memory 84,8 %**, MeMoon 82,2 % und Mastra 80,6 % ([Vergleich auf Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-1m#published-results-of-other-memory-systems-on-beam-1m)).

## Screenshots

![Memory Produktübersicht](assets/screenshots/memory-product-overview.png)

![Knowledge Graph](assets/screenshots/memory-knowledge-graph-demo.png)

![MCP-Verbindung](assets/screenshots/memory-mcp-quick-connect.png)

## Hosting und Datenschutz

Der gehostete Dienst nutzt HTTPS und speichert Daten in PostgreSQL bei Hetzner in Nürnberg, Deutschland. Die Anwendung und PostgreSQL Row Level Security begrenzen den Zugriff auf das jeweilige Konto. Embeddings und optionale KI-Funktionen können Inhalte an konfigurierte Modellanbieter außerhalb der EU übermitteln. Siehe die [Datenschutzerklärung](https://studiomeyer.io/de/privacy).

Du kannst deine Kontodaten im Portal exportieren. Tarife für StudioMeyer Memory: Free, Pro und Max. Team und Custom gibt es auf Anfrage. Details: [Tarife und Preise](https://studiomeyer.io/de/services/memory#pricing). Die Grenzen findest du auch im [Produktmanifest](product-manifest.json).

## Über das Projekt

[StudioMeyer](https://studiomeyer.io) hat ein gemeinsames Gedächtnis für verschiedene KIs entwickelt. Was wir mit einer KI schon geklärt hatten, mussten wir der nächsten oft von vorn erklären. Mit jedem Projekt wuchs es weiter, und aus unserem Werkzeug wurde unser Produkt. StudioMeyer betreibt den gehosteten Dienst. Für die Dokumentation und Beispiele in diesem Repository gilt die [MIT-Lizenz](LICENSE).

Memory hält fest, was du mit deinen KIs erarbeitest. [StudioMeyer RAG](https://github.com/studiomeyer-io/studiomeyer-rag) durchsucht ganze Dokumente und zeigt die Stelle im Original. [StudioMeyer CRM](https://github.com/studiomeyer-io/studiomeyer-crm) pflegt Kontakte und hält fest, welche Angebote noch offen sind.

[Änderungen](CHANGELOG.md) · [MCP-Registry](server.json) · [Sicherheit melden](SECURITY.md)

---

StudioMeyer · Ein Gehirn für deine KI · [studiomeyer.io](https://studiomeyer.io)
