<img src="assets/icon-512.png" alt="StudioMeyer Memory" width="72" />

# StudioMeyer Memory

[Deutsch](README.de.md) · [Connect](https://studiomeyer.io/en/services/memory#connect) · [Whitepaper](https://studiomeyer.io/en/services/memory/whitepaper) · [PDF](https://studiomeyer.io/whitepapers/memory-en.pdf)

> **More than memory. A brain for your AI.**
>
> Connects the dots. Learns from mistakes. Catches contradictions.

[![MCP Registry](https://img.shields.io/badge/MCP-Registry-blue)](https://registry.modelcontextprotocol.io/?q=io.studiomeyer%2Fmemory)
[![Glama](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory/badges/score.svg)](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory)
[![AllMCPs Verified](https://allmcps.com/api/badge/studiomeyer-memory)](https://allmcps.com/mcp/studiomeyer-memory?verify=312a42bf-cee9-444a-8e57-a27c87942236)

## A brain for your AI

StudioMeyer Memory is a knowledge graph that your AI assistants share. Your AI creates an entry for each person and project and links facts and decisions to it. It follows those links to find what it needs, so it does not have to read through entire conversations. A decision keeps its date and its reason. If you change your mind, you can still see what applied then and what applies now. Your knowledge stays. Your AI can change.

| Built-in chatbot memory | StudioMeyer Memory |
| --- | --- |
| Memories from your chats | Knowledge from every connected system |
| Organized by conversation | Linked by topic and project |
| Earlier statements in your chat history | Decisions with dates and reasons |
| Tied to one provider | Switch assistants and keep working |

The longer you work with your AI, the less you have to explain. When you return to a project, it can draw on earlier decisions without a reminder. It keeps a record of what went wrong and how you fixed it. Memory can also flag new information that conflicts with something you saved earlier, and you decide which version to keep.

## Benchmarks

| Benchmark | Result | Setup | Data |
| --- | --- | --- | --- |
| BEAM 1M | 84.8 % | Authors' scoring with partial credit, StudioMeyer Memory 3.87.0 (knowledge graphs built with 3.83.0). 700 questions from 35 conversations. GPT-6.2 Sol wrote the knowledge graphs and answered the questions, and Gemini 3 Flash judged the answers. | [BEAM 1M dataset on Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-1m) |
| BEAM 100K | 83.9 % | Authors' scoring with partial credit, StudioMeyer Memory 3.82.0. 400 questions from 20 conversations. Claude Opus 5.6 wrote the knowledge graphs, GPT-6.2 Sol answered, and Gemini 3 Flash judged the answers. | [BEAM 100K dataset on Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-100k) |
| LongMemEval-S | 92.4 % (462 of 500) | Measured 21 Dec 2026 with an experimental adapter and judged by GPT-4o. | [LongMemEval-S section](#longmemeval-s-results) |

Only BEAM 100K compares the same model with and without Memory. GPT-6 Luna scores 69.5% with StudioMeyer Memory and 61.1% with the whole conversation in context and no Memory. With Memory it scores higher in 19 of 20 conversations and reads 77% fewer new tokens per question at the median.

Published BEAM 1M results: past.dev 90.7 %, Basira 90.6 %, OpenCrawl 89.5 %, Tideline 88.3 %, SillyMemory 86.6 %, Lobu 85.2 %, **StudioMeyer Memory 84.8 %**, MeMoon 82.2 % and Mastra 80.6 % ([comparison on Hugging Face](https://huggingface.co/datasets/studiomeyer-io/studiomeyer-memory-beam-1m#published-results-of-other-memory-systems-on-beam-1m)).

## Screenshots

![StudioMeyer Memory overview](assets/screenshots/memory-product-overview.png)
*Product overview*

![Knowledge Graph demo](assets/screenshots/memory-knowledge-graph-demo.png)
*Knowledge Graph demo*

![MCP quick connect](assets/screenshots/memory-mcp-quick-connect.png)
*Connect via MCP in seconds*

## Which variant?

Use **StudioMeyer Memory** when several devices or agents need the same account and knowledge graph. This repository contains the hosted connector's documentation and examples. Connect an MCP client using the instructions below.

For a single machine, [**local-memory-mcp**](https://github.com/studiomeyer-io/local-memory-mcp) runs over stdio and stores records in SQLite. Its MIT-licensed source is available there. You can use its 25 tools without an account or API key. The two products have separate stores. The local JSON export works with the local `memory_import` tool. The hosted importer reads the [chat exports listed below](#import).

## Connect over MCP

Use Streamable HTTP with an API key or sign in with OAuth 2.1. You can sign in with Google, GitHub, Discord or email. For email sign-in, follow the link or enter the eight-digit code from the same message.

Use `https://memory.studiomeyer.io/mcp-base` on every plan. When you change plans, keep the same address and refresh the tool list. Your permissions still apply. Run `tools/list` to see which tools your connection can use.

| Profile | Endpoint | Without MCP Apps | With MCP Apps |
| --- | --- | ---: | ---: |
| `kern` (Free) | `https://memory.studiomeyer.io/mcp-base` | 11 | 13 |
| `pflege` (Pro, Max) | `https://memory.studiomeyer.io/mcp-base` | 19 | 21 |
| `admin` | `https://memory.studiomeyer.io/mcp?profile=admin` | 56 | 56 |
| `directory` | `https://memory.studiomeyer.io/mcp-directory` | 4 | 4 |

Every plan includes the agent mailbox. Use `nex_delegate` to send a task, read it or reply. The recipient sees open mail when its next session starts. Anyone with read access to that account can see the messages. Sending and replying require write access. Messages stay available after a downgrade to Free.

The product manifest lists the Free tools by default. Each subscription's `baseProfile` selects its catalog. Custom accounts follow their agreement. The extra maintenance tools require `memory:maintain` even after an upgrade.

Use `kern` to search, save and correct facts. The `pflege` profile also lets you review history, merge entries and replay sessions. The full `admin` catalog is intended for administrators and existing integrations. Choosing a profile changes the tool list. It grants no additional permissions or paid features. Clients with MCP Apps can display a graph and timeline. The directory connection exposes three read tools and one explicit save action (`find_entities`, `get_entity`, `recall_memory`, `save_memory`).

### Claude Desktop / Cowork
In Settings, open Connectors and add this URL.
```
https://memory.studiomeyer.io/mcp-base
```

### Claude Code
```bash
claude mcp add --transport http memory https://memory.studiomeyer.io/mcp-base
```

### Cursor

In MCP settings, add an HTTP server, enter `https://memory.studiomeyer.io/mcp-base` and sign in through the browser.

### Grok Bot

Send this prompt and open the sign-in card in the chat.

> Set up StudioMeyer Memory for me at https://memory.studiomeyer.io/mcp-base and read nex_guide after I sign in.

### ChatGPT

Your workspace needs permission to add custom MCP servers. On the web, open Plugins, add a custom MCP server and enter `https://memory.studiomeyer.io/mcp-base`. Choose OAuth, review the access request and sign in. Check which tools are available before using them in chat.

### Other clients using a local bridge

```bash
npx mcp-remote https://memory.studiomeyer.io/mcp-base
```


## REST API

To connect a script or custom agent, sign in to the [portal](https://studiomeyer.io/en/portal/memory#memory-key), create an API key and send it as a Bearer token.

```bash
# 1. Store a memory
curl -X POST https://memory.studiomeyer.io/api/learn \
  -H "Authorization: Bearer nex_your_key" \
  -H "Content-Type: application/json" \
  -d '{"category": "insight", "content": "Users prefer dark mode"}'

# 2. Search
curl -X POST https://memory.studiomeyer.io/api/search \
  -H "Authorization: Bearer nex_your_key" \
  -H "Content-Type: application/json" \
  -d '{"query": "user preferences"}'
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/account` | Account info, plan, limits |
| `POST` | `/api/learn` | Store a learning |
| `POST` | `/api/search` | Search all knowledge |
| `POST` | `/api/decide` | Log a decision |
| `POST` | `/api/entity` | Create/update entity |
| `POST` | `/api/import` | Import from ChatGPT/Claude/Gemini/Copilot/Perplexity |
| `POST` | `/api/backfill` | Generate embeddings |
| `GET` | `/api/export` | Download a limited Markdown snapshot |
| `POST` | `/api/checkout` | Upgrade plan (Stripe) |

The running server publishes its [supported REST data API](https://memory.studiomeyer.io/openapi.json). The [repository reference](openapi.yaml) also describes import and checkout.

## SDKs

Generate a typed client from the [hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json).

## Features

### Core Memory
- Hybrid search combines semantic vectors (`text-embedding-3-large`, 1,024 dimensions), trigram and full-text matches, graph traversal, time and contradiction signals. When a question names an entity, a topic phase ranks its facts and those of its neighbours by the remaining search terms.
- Duplicate detection skips identical learning text within the same project and category. Similar entries can be flagged for review.
- **10 learning categories** · pattern, mistake, insight, research, architecture, and more
- **Decision logging** · track choices with reasoning for traceability

### Knowledge Graph (All Plans)
- **Entities** · people, tools, projects, concepts
- **Observations** · facts attached to entities with temporal validity
- **Relations** · typed, directional connections between entities
- **Graph traversal** · 2-hop BFS search through connections
- **Temporal queries** · "What was true on March 15th?"

### Intelligence
- **Contradiction Detection** · automatically flags conflicting facts
- **Trust Weighting** · verified memories win near-ties over unverified agent claims (memory-poisoning defense, July 2026)
- **Multi-tenant-safe vector search** · `hnsw.iterative_scan` keeps tenant/project filters from silently swallowing results; an embedding-dimension guard makes config drift loud instead of silently degrading search
- **FadeMem Adaptive Decay** · important memories fade 6x slower
- **Confidence Scoring** · 0-1 scores with temporal decay
- **Bi-temporal Model** · event time + ingestion time
- The dream cycle can consolidate memories. Merging learnings during this cycle requires explicit opt-in. The maintenance tools can also backfill missing embeddings.

### Multi-Agent
- **Agent namespaces** · scope memories to specific agents
- **Cross-agent search** · search across all agents by default
- **Shared Knowledge Graph** · one graph, multiple agents

### Import

The [portal](https://studiomeyer.io/en/portal/memory) and the REST API support different import formats. Portal imports are available on Pro; see [plans and pricing](https://studiomeyer.io/en/services/memory#pricing) for the other plans. All three standard plans support `POST /api/import` with the following options.

- **5 platforms** · ChatGPT, Claude, Gemini, GitHub Copilot, Perplexity
- **Optional AI extraction** · Pro can extract entities, learnings, decisions and relations with AI; see [plans and pricing](https://studiomeyer.io/en/services/memory#pricing) for the other plans. Set `extractWithLLM` to `false` for basic extraction, including in previews. Free always uses basic extraction.
- **Preview mode** · analyze before importing

## LongMemEval-S results

On 21 December 2026 we ran all 500 questions from the filtered LongMemEval-S set in an isolated evaluation. The original GPT-4o judge accepted **462 of 500 answers (92.4%)**, including 30 correct abstentions.

An experimental adapter selected conversation turns for each question. OpenAI Luna read those turns and wrote the answers. The test excluded conversations belonging to other questions. The score describes this specific setup. It does not measure accuracy in a live Memory account.

Sections 3.2 and 4.3 of the [Memory whitepaper](https://studiomeyer.io/whitepapers/memory-en.pdf) describe the setup and the results.

## Pricing

<!-- product-pricing:start -->
StudioMeyer Memory plans: Free, Pro and Max. Team and Custom are available on request. Details: [plans and pricing](https://studiomeyer.io/en/services/memory#pricing).

### Connect your team

1. **Owner.** For a Team plan, [contact StudioMeyer](mailto:hello@studiomeyer.io). Sign in to [Memory → Team](https://studiomeyer.io/en/portal/memory/team), invite people by email and choose read or edit access. Each pending invitation reserves a seat for seven days. People you add can read the existing knowledge in your Memory.
2. **Member.** Open your invitation and accept it in the portal with the invited email address. You do not need your own subscription. [Connect your AI app](https://studiomeyer.io/en/services/memory#connect) using that same address, then choose the team. If you already have a personal connection, reconnect to choose. Personal data in your own Memory stays separate.
3. **Permissions.** Readers can search and read team knowledge. Editors can also add and change it. After a role change, reconnect your app. Removing a member or leaving a team ends access.
<!-- product-pricing:end -->

### Service limits

The current limits for Free, Pro and Max are listed on the [StudioMeyer Memory page](https://studiomeyer.io/en/services/memory#pricing). Details for Team and Custom are available on request. Check `GET /api/account` for the limits of your account.

All clients on an account share the default MCP limit of 60 requests per minute. Authenticated requests for connection setup and tool discovery also count toward the daily limit. The service records daily usage asynchronously.

**Free.** Semantic search and storage can use embeddings. Free runs without generative AI or reranking, including when you save facts, import data or end a session.

**AI features by plan.** Saving a fact, previewing or importing data and ending a session can use a language model. Depending on your plan, the provider and your settings, search can rerank results or issue a follow-up query; see [plans and pricing](https://studiomeyer.io/en/services/memory#pricing). If your profile lists `nex_rerank`, you can also call it separately with a configured provider.

**AI extras.** Memory checks for contradictions, reranks search results and analyzes imports with a language model. See [plans and pricing](https://studiomeyer.io/en/services/memory#pricing) for what each plan includes.

**Provider keys.** Pro can use its own OpenRouter and Jina keys; see [plans and pricing](https://studiomeyer.io/en/services/memory#pricing) for the other plans. The provider bills the key owner for calls made with that key. Hosted embeddings and chat responses in the web portal use separate service credentials. The account field `providerBudget` reports the status of hosted embeddings and language model limits. It does not show a balance or remaining credits.

All three standard plans support API keys, agent attribution and REST imports. Imported records count toward storage limits. Free and Pro can store up to ten times their active fact allowance across current facts, older versions and proposals. Archived learnings fall outside the active count.

## Reading and exporting a project

Memory can return a complete table as a read-only export with a SHA-256 checksum. To deliver part of a graph, select a project or a group of entities and provide an explicit recipient using `audience`. Existing records start as internal. A recipient-specific export includes only explicitly released records and checks their sources. Available formats include JSON and Portable Memory 1.2. Section 2.5 of the [whitepaper](https://studiomeyer.io/whitepapers/memory-en.pdf) explains controlled sharing.

## Writing facts and transferring memories

Call `nex_guide` with `{"topic":"writing"}` for dated facts, evidence and directed relationships. Use `{"topic":"transfer"}` for a selected conversation export or pasted memory list. It explains how to preview separate batches and account for partial writes.

## Checking results

Since Memory 3.74.7, `nex_search` can return relevant turns from several imported conversations. The `sessions` field includes the date and a turn number for each listed session. Pass `sessionId` and `turn` inside `episodeContext` to read the original.

Since Memory 3.75.0, a question that needs more than one piece of evidence can get a second search, depending on your plan (see [plans and pricing](https://studiomeyer.io/en/services/memory#pricing)). When the completeness check is available and names a gap, Memory searches for it and keeps the leading hits of both rounds. Set `agentic: false` to switch the follow-up search off.

Since Memory 3.78.0, `nex_search` reads a named day in the question, such as "last Saturday" or "on Valentine's Day", and hits from imported conversations carry `sessionWeekday` and `sessionDaysAgo`. When you ask about your own history, your own turns keep most of the result window.

Since Memory 3.79.0, a question about your own history also shows what else you said in the conversations that matched. The first eight entries of `sessions` carry `ownTurns`, your own turns of that conversation that the results do not already show. `ownTurnsComplete` says that the results and `ownTurns` together are all of your turns this search can see.

Since Memory 3.86.0, `nex_search` answers in the sparse form when a call names no `mode`: the same hits in the same order, without scores and without the second copy of the texts. `mode: "standard"` returns the long form for one call. The answers of `nex_search`, `nex_entity_open`, `nex_entity_history` and `nex_recall_timeline` stay within 32,000 bytes, because many clients cut a longer answer without saying so. A search shortens the texts of its later hits and marks them `truncated: true`. `budget` and `message` say what was shortened or left out, and `episodeContext` still reads an imported message whole. The other three tools end the page, and `hasMore` with `nextObservationOffset` or `nextCursor` leads to the next one. A hit or fact that replaced another one carries `was`, the earlier wording with the time it applied.

Since Memory 3.87.0, a search that lost one of its steps says `degraded: true` and names the step in `failedPhases`. Ask again before you conclude that something is not stored. `nex_entity_open` takes up to 32 names in one call and returns ten matches per page, and `nextNameOffset` leads to the next one.

Use `secondQuery` with `nex_search` to compare a second phrasing. Both result lists keep their own evidence. If the first hit lacks a requested version, identifier or date, `missing_exact_evidence` tells you to check the source. Use `secondPass: false` to skip additional lookups. A saved search route requires explicit agreement.

When you ask for a recommendation, `nex_search` can return prior failures and contrary evidence separately. Set `countercheck: true` to request it explicitly or `false` to skip it. The original results keep their ranking.

Link decisions, learnings and observations to current facts in the same project with `basisIds`. Use `nex_entity_history` with `action: "impact"` and the old observation ID to find records that may need review. The action leaves those records unchanged. Use `check_evidence` to inspect provenance. Hosted Memory has no access to a private document archive. Use `correction_tests` to check supported correction sequences without exporting the original text or identifiers.

Use `focus` for a task-specific briefing. Set `reviewWhen` on a decision and call `nex_decide` with `action: "check_review"` and the decision ID to see which conditions have supporting facts.

## Sessions, reads and corrections

Pass a stable `conversationId` with every MCP call in one conversation. Different
conversations under the same account use separate sessions. `agentId` attributes or
filters knowledge; it is not a conversation boundary. Clients without
`conversationId` retain the legacy session behavior.

Use `readOnly: true` on read operations to avoid memory and session mutations.
`trackUsage: false` on retrieval also disables session bookkeeping and memory
reinforcement. SaaS request quotas and security accounting still apply. Write
operations with `readOnly: true` return an error.

Similarity alone does not authorize replacing a fact. Non-identical near matches
are preserved as separate learnings with update guidance. To correct a learning, call
`nex_learn_update` with its exact `id` and replacement `content`; short corrections
are valid. The response reports whether the new embedding was stored or is pending.
Search rank is a ranking score, not a percentage; abstention reports its reason
separately from the returned candidates.

To permanently delete one learning, use `nex_learn_archive` with `action: "delete"`,
the exact `id` and `confirm: true`. Use the archive action when you need to restore it later.

For controlled changes such as replacing an entity fact or merging entities, request
a preview with `dryRun: true`. On the stateless `/mcp-base` endpoint, repeat the same
change with the returned `confirmToken` and omit `dryRun`. The token works once
within five minutes for the same account, tool, parameters and selected records.
Both calls must reach the same server process. A client that supports MCP forms
can connect to `/mcp-confirm`, where the form takes precedence. Marking a
learning as human-verified (`verified: true`) requires the form.

Use `nex_entity_replace` to correct a fact when you
know its entity and leading keyword. For example, select `Rollout, Thursday`
on Project Atlas with `keyword: "Rollout"` and propose
`replacementContent: "Rollout, Friday"`. The whole field before the first
comma must match, ignoring case and surrounding spaces. A preview returns
the current fact's ID and text alongside the proposed text. Confirm the
unique match by form or token as described above. With zero or multiple
matches, the server returns candidate IDs and text without writing. A
confirmed successor inherits the core flag. The earlier version remains
available through `nex_entity_history`. An account at its retained fact-version
limit can still preview a change. Saving a further version requires available capacity.

## Product facts and release checks

[product-manifest.json](product-manifest.json) lists prices, service limits and the tool names for each profile, with and without MCP Apps. The Postman collection covers REST operations.

Run `node scripts/sync-product-facts.mjs --check` before publishing documentation. Test the Python example offline with `python -m unittest discover -s examples` after installing Requests.
On a new server release, export its manifest, run the script without `--check`,
and review the resulting diff. Daily plan limits are separate from the configurable
MCP request burst limit (default 60 requests per minute per tenant).

## Security

- Authorize a compatible MCP client via OAuth 2.1 with PKCE. The available Memory scopes are `memory:read`, `memory:write`, `memory:maintain`.
- The hosted service uses HTTPS and stores data in PostgreSQL at Hetzner in Nuremberg, Germany.
- The application filters requests by account. PostgreSQL row-level security also applies to hosted Memory content tables.
- Embeddings and optional AI features may send relevant content to configured model providers outside the EU.
- Secret scanning checks for supported patterns. It cannot remove all personal information.
- Use `GET /api/export` for a limited Markdown snapshot. The [Memory portal](https://studiomeyer.io/en/portal/memory) provides account data in JSON.

## Examples

See the [examples/](examples/) folder:
- Python basic usage
- LangChain integration
- CrewAI multi-agent
- TypeScript basic
- ChatGPT import
- [Check monthly prices with Python](examples/06-sdk-usage.py) using the public catalog. This example needs no API key.

## Resources

- For built-in help, call `nex_guide` with `{"topic":"quickstart"}` if your profile lists it.
- **Postman Collection:** [Download](postman/StudioMeyer-Memory-API.postman_collection.json)
- [Hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json)
- **MCP Registry:** [io.studiomeyer/memory](https://registry.modelcontextprotocol.io/?q=io.studiomeyer%2Fmemory)

## About StudioMeyer

[StudioMeyer](https://studiomeyer.io) developed a memory that different AI assistants could share. We would work something out with one AI and then have to explain it all over again to the next. Each project added to it, and today the tool we made for ourselves is our product. The hosted service runs at Hetzner in Nuremberg, Germany.

Memory keeps what you and your AI work out. [StudioMeyer RAG](https://github.com/studiomeyer-io/studiomeyer-rag) searches full documents and shows the exact passage behind an answer. [StudioMeyer CRM](https://github.com/studiomeyer-io/studiomeyer-crm) keeps contacts, conversations and open deals.

## License

The [MIT license](LICENSE) covers the documentation and examples in this repository. StudioMeyer operates the hosted service.

## Links

- 🌐 [memory.studiomeyer.io](https://memory.studiomeyer.io)
- 🏢 [studiomeyer.io](https://studiomeyer.io)

---

StudioMeyer · A brain for your AI · [studiomeyer.io](https://studiomeyer.io)
