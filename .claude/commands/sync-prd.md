# Sync PRD

> Updates the living PRD on Notion with changes made this session. Run at the end of any implementation session.

## Steps

### 1. Gather changes

```bash
cd "/Users/timdrabandt/Projects/Amp Project" && git diff HEAD --stat && echo "---" && git log --oneline -5
```

Also review what was discussed and built in this session that isn't yet in git (in-progress work, decisions made, open items resolved).

### 2. Fetch the current PRD

Look for the `**Live PRD:**` URL in CLAUDE.md and fetch that page from Notion to see its current state before appending.

If no PRD URL exists in CLAUDE.md, stop and ask the user:

> "No PRD is linked for this project. Paste a Notion page URL, or I'll create one in the PRD database (`https://www.notion.so/typemachine/31d58e2f03d480468d2dda29903bd4e2`)."
> Then update CLAUDE.md with the result before continuing.

### 3. Compose the update entry

For each meaningful change this session, compose an entry with:

- **What changed** — feature, fix, refactor, or config (reference file paths)
- **Why** — the motivation or decision behind the change
- **Files affected** — list the key files modified
- **Open items** — any new open items introduced, or existing ones resolved

Format as a dated section:

```
## Session — [DATE]
...
```

### 4. Append to the PRD

Use the Notion MCP tool to append the new section to the bottom of the PRD page.

- Do NOT rewrite or summarize existing content — append only
- If nothing meaningful changed this session, confirm: "No PRD-worthy changes this session."

### 5. Confirm

Report: "PRD updated — [N] change(s) appended to Notion."
