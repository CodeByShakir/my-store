# Code Style & Mentorship Rules

## 1. Readability Over Cleverness

- Write clear, explicit, self-documenting code. Avoid dense one-liners, nested ternaries, or unnecessary abstractions.
- Use descriptive variable and function names that state their exact purpose (e.g., `fetchFilteredProducts` instead of `getData`).
- Keep functions small and single-purpose. Separate data fetching, state updates, and DOM/UI rendering into distinct functions.

## 2. Comment the "Why", Not Just the "What"

- Add concise inline comments above any non-obvious logic explaining *why* that pattern is used (e.g., event delegation, debouncing, `Map`/`Set` lookups, nullish coalescing `??`, soft deletes, or `selectinload`).
- Place the entry point (`init()` or main component/app export) clearly at the bottom or top with a brief step-by-step overview comment showing the execution flow.

## 3. Built-In Learning Recap

- Whenever you write or modify code using intermediate or advanced JavaScript, TypeScript, React, or Python patterns (such as closures, `Promise.all`, `Map`/`Set`, array `.reduce()`, custom hooks, SQLModel relationships, Alembic migrations, or async middleware), end your response with a brief **"New Concepts Used"** bullet list explaining:
  1. **What it is** (1 sentence)
  2. **Why it was used here** (the specific problem it solves in this file)
