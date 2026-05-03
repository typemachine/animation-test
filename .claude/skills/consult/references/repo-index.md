# Reference Repository Index

## Agency Agents — `/Users/timdrabandt/Projects/agency-agents`

Collection of 152+ specialized AI agent personalities. Each agent is a markdown file with YAML frontmatter (name, description, color, emoji, vibe) and structured sections for identity, mission, deliverables, workflow, communication style, and success metrics.

### Categories

| Directory | Count | Focus |
|---|---|---|
| `engineering/` | 26 | Frontend, backend, mobile, AI, DevOps, security, SRE, databases |
| `marketing/` | 29 | Content strategy, SEO, email, analytics, community, brand |
| `specialized/` | 28 | Newsletter, podcast, academic research, niche roles |
| `design/` | 8 | UI design, UX research, brand guardian, visual storytelling |
| `sales/` | 8 | Discovery, proposals, account strategy, coaching |
| `testing/` | 8 | QA automation, security, performance, accessibility |
| `paid-media/` | 7 | PPC, paid social, programmatic, auditing |
| `support/` | 6 | Customer support, community, technical support |
| `project-management/` | 6 | Scrum, coordination, agile coaching |
| `spatial-computing/` | 6 | AR/VR/metaverse |
| `academic/` | 5 | Research assistants, academic writing, education |
| `game-development/` | 5 | Game design, art direction |
| `product/` | 5 | Product management, feature architecture |
| `strategy/` | 3 | Business strategy, competitive analysis |

### File pattern
`{category}/{category}-{agent-slug}.md` — e.g., `design/design-ui-designer.md`

### Search tips
- Browse by category directory for domain-specific agents
- Grep for keywords in agent descriptions: `grep -rl "keyword" /Users/timdrabandt/Projects/agency-agents/`
- README.md has the full roster with one-line descriptions

---

## Claude Code Best Practice — `/Users/timdrabandt/Projects/claude-code-best-practice`

Comprehensive reference for Claude Code configuration patterns, skills, hooks, commands, and orchestration workflows.

### Key directories

| Directory | Focus |
|---|---|
| `best-practice/` | Core docs: commands (64 official), sub-agents (16 fields, 5 types), skills, settings (60+ options), MCP, memory, CLI flags |
| `tips/` | Expert tactical insights from practitioners |
| `implementation/` | Code examples demonstrating patterns |
| `development-workflows/` | Workflow patterns (cross-model, deployment) |
| `orchestration-workflow/` | System architecture examples |
| `.claude/` | Live config examples: agents, commands, skills, hooks, rules |
| `tutorial/` | Getting started guides (Mac/Windows/Linux) |

### Key files for common lookups

| Topic | File |
|---|---|
| Slash commands | `best-practice/claude-commands.md` |
| Sub-agents | `best-practice/claude-sub-agents.md` |
| Skills | `best-practice/claude-skills.md` |
| Settings/config | `best-practice/claude-settings.md` |
| MCP servers | `best-practice/claude-mcp.md` |
| Memory system | `best-practice/claude-memory.md` |
| CLI flags | `best-practice/claude-cli-startup-flags.md` |
| Skills implementation | `implementation/claude-skills-implementation.md` |
| Hooks implementation | `implementation/claude-hooks-implementation.md` |
