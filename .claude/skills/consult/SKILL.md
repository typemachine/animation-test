---
name: consult
description: Consult the reference repositories for agent personalities and Claude Code best practices. Use when the user says /consult, asks about agent prompts, Claude Code configuration (skills, hooks, commands, sub-agents, MCP, settings, memory), wants to find an agent personality for a domain, needs Claude Code setup patterns, or asks "how should I configure X" or "is there an agent for Y." Also use proactively when building skills, commands, hooks, or agent definitions — check best practices before proposing a pattern.
---

# Consult

Look up agent personalities and Claude Code best practices from the two reference repositories. Read [references/repo-index.md](references/repo-index.md) first to orient on repo structure and find the right files.

## Repositories

| Repo | Path | Use for |
|---|---|---|
| Agency Agents | `/Users/timdrabandt/Projects/agency-agents` | Agent personalities, prompt structures, domain-specific workflows |
| Claude Code Best Practice | `/Users/timdrabandt/Projects/claude-code-best-practice` | Skills, hooks, commands, sub-agents, settings, MCP, memory patterns |

## Workflow

### 1. Classify the query

Determine which repo (or both) to consult:

- **"Find an agent for X"** / **"How should this agent behave?"** → Agency Agents
- **"How do I set up skills/hooks/commands?"** / **"Best way to configure X"** → Claude Code Best Practice
- **"Build a skill that uses an agent pattern"** → Both

### 2. Find the right files

Use the index in [references/repo-index.md](references/repo-index.md) to identify:
- Which category/directory to look in
- Which specific files to read

For **Agency Agents**: browse the category directory or grep for keywords across agent files.
For **Claude Code Best Practice**: go to the specific best-practice or implementation file for the topic.

### 3. Read and synthesize

Read the relevant files from the repo(s). Extract what's applicable to the current question or task. Don't dump raw file contents — synthesize into actionable guidance.

### 4. Apply to context

Connect findings to the current work:
- If building a skill → show the recommended pattern with the user's specific details filled in
- If looking for an agent → summarize the best match and highlight relevant sections
- If configuring Claude Code → provide the specific config with explanations

## Guidelines

- **Read, don't guess.** Always read the actual repo files rather than relying on general knowledge. These repos may have specific patterns that differ from defaults.
- **Cite sources.** Reference the specific file path when sharing findings so Tim can read the full context.
- **Cross-reference.** When a best-practice doc references an implementation example, read both.
- **Stay current.** These repos are git-managed and may update. Read the current state, not cached knowledge.
