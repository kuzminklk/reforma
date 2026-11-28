# Documentation

| Folder                 | Contents                                            |
| ---------------------- | --------------------------------------------------- |
| [specs](specs)         | Behaviour specifications and acceptance criteria    |
| [decisions](decisions) | Architecture decision records                       |
| [design](design)       | v2 redesign brief, visual language and typography   |
| [content](content)     | Content provenance and open questions for the salon |
| [qa](qa)               | Verification reports and screenshots                |

Documentation is written in English. User-facing copy lives in
[`messages`](../messages) and [`src/content`](../src/content). Start with
[../AGENTS.md](../AGENTS.md) for day-to-day conventions and
[../README.md](../README.md) for what the project is and how to run it.

## Reading order for a new contributor

1. [../README.md](../README.md) — what the project is and how to run it.
2. [design/redesign-v2.md](design/redesign-v2.md) — the current v2 art direction
   and section brief.
3. [specs/site-structure.md](specs/site-structure.md) — what the page must do.
4. [decisions/0008-v2-photography-led-redesign.md](decisions/0008-v2-photography-led-redesign.md)
   — why v2 looks the way it does.
5. [design/visual-language.md](design/visual-language.md) — how it should look.
6. [design/typography.md](design/typography.md) — the type system.
7. [content/sources.md](content/sources.md) — where every fact came from.
8. [content/image-credits.md](content/image-credits.md) — photography provenance
   and credits.
9. [qa/2026-11-28-v2-redesign.md](qa/2026-11-28-v2-redesign.md) — the current QA
   report and defect list.

## Status vocabulary

- `draft` — agreed but not implemented.
- `implemented` — shipped and verifiable in the repository.
- `partial` — shipped with a known limitation, listed in the spec.
- `deprecated` — kept for history, superseded by another document.
