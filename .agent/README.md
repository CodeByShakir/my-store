# `.agent/` Workspace Customizations for `my-store`

This directory holds project-specific rules, skills, and lifecycle hooks automatically discovered by Antigravity.

```text
my-store/
├── AGENTS.md                              # Always-on root project instructions
└── .agent/
    ├── README.md                          # This guide
    ├── hooks.json                         # Lifecycle hook registry (SessionStart, PreToolUse)
    ├── rules/
    │   ├── code-style-mentorship.md       # Readability, "why" comments, and learning recaps
    │   └── store-architecture.md          # FastAPI/SQLModel soft-delete & frontend conventions
    ├── hooks/
    │   ├── README.md                      # Hook documentation & how to toggle safety-guard
    │   ├── session-context.ps1            # Injects store rules reminder on SessionStart
    │   └── safety-guard.ps1               # Optional PreToolUse guard against destructive commands
    ├── skills/
    │   ├── add-store-entity/SKILL.md      # End-to-end runbook for new store resources
    │   ├── verify-store/SKILL.md          # Lint, type-check, and JS syntax verification
    │   └── git-commit-helper/SKILL.md     # Conventional Commit message generator
    └── agents/
        ├── README.md                      # Subagent roles & access matrix
        ├── backend-engineer.md            # FastAPI + SQLModel + Alembic worker
        ├── frontend-engineer.md           # HTML + Tailwind + modular JS worker
        ├── qa-verifier.md                 # Pytest, ruff, mypy, and JS syntax verifier
        ├── db-architect.md                # Read-only PostgreSQL schema & migration advisor
        └── code-reviewer.md               # Read-only rules & security auditor
```
