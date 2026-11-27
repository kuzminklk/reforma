# Documentation

| Folder                 | Contents                                                     |
| ---------------------- | ------------------------------------------------------------ |
| [specs](specs)         | Behaviour specifications and acceptance criteria             |
| [decisions](decisions) | Architecture decision records                                |
| [design](design)       | Design brief, visual language and typography                 |
| [content](content)     | Content provenance and open questions for the salon          |
| [qa](qa)               | Verification reports and screenshots                         |

Documentation is written in English. User-facing copy lives in
[`messages`](../messages) and [`src/content`](../src/content). Start with
[../AGENTS.md](../AGENTS.md) for day-to-day conventions and
[../README.md](../README.md) for what the project is and how to run it.

## Reading order for a new contributor

1. [../README.md](../README.md) — what the project is and how to run it.
2. [specs/site-structure.md](specs/site-structure.md) — what the page must do.
3. [decisions/0001-nextjs-app-router-next-intl.md](decisions/0001-nextjs-app-router-next-intl.md)
   — why the stack is what it is.
4. [design/visual-language.md](design/visual-language.md) — how it should look.
5. [design/typography.md](design/typography.md) — the type system.
6. [content/sources.md](content/sources.md) — where every fact came from.

## Status vocabulary

- `draft` — agreed but not implemented.
- `implemented` — shipped and verifiable in the repository.
- `partial` — shipped with a known limitation, listed in the spec.
- `deprecated` — kept for history, superseded by another document.
