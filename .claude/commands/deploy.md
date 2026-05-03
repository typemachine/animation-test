# Deploy to Raspberry Pi

Push the current state to GitHub and deploy to the Pi in one step.

## Steps

### 1. Pre-flight checks

1. Read `scripts/pi-config.env` — if it contains `192.168.1.X` (the placeholder), STOP and tell the user:
   > "Pi config has placeholder values. Edit `scripts/pi-config.env` with your Pi's IP, username, and app directory, then run `/deploy` again."
2. Run `git status` — if there are uncommitted changes:
   - Stage all changed files: `git add -A`
   - Generate a commit message in conventional commits format summarizing the changes
   - Show the staged files and proposed message
   - STOP and wait for user confirmation before committing
   - On confirmation: commit and continue
3. If there are no changes and nothing to push, skip to step 3.

### 2. Build check

Run the `build-check` skill to verify the local build is clean.

- If it fails: STOP — fix errors before deploying.

### 3. Deploy

Run the deploy script:

```bash
bash scripts/deploy-pi.sh
```

Watch the output. If SSH fails or the remote build fails, report the error clearly.

### 4. Report

After successful deploy, output:

```
✅ Deployed to Pi
   Commit: <short hash>
   Branch: <branch>
   Target: <PI_USER>@<PI_HOST>
   App:    http://<PI_HOST>:3000
```

If deploy failed, output the error and suggest next steps.
