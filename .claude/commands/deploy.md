# /deploy

Deploy the portfolio to Netlify and report a full deployment summary.

## Steps

1. **Note the start time** — record `Date.now()` mentally or via bash: `date` — you'll need it for the duration calculation.

2. **Run the build** — execute `node build.js` from the project root (`D:\Vibe Coding\claude`). Capture the output and note how many files were updated vs already up to date.

3. **Get a fresh deploy token** — call the `netlify-deploy-services-updater` MCP tool with:
   - `operation`: `deploy-site`
   - `siteId`: `ff0a9ecf-c1a7-4dc7-b37f-f4c8d7d72d67`

4. **Run the deploy command** it returns. Capture the full output including `deployId`, `buildId`, and `siteUrl`.

5. **Calculate duration** — get the end time and compute elapsed seconds.

6. **Report the deployment summary** using this format:

---

## Deployment Summary

| | |
|---|---|
| **Status** | ✅ Success (or ❌ Failed) |
| **Live URL** | https://poliksena.netlify.app |
| **Deploy ID** | `[deployId from output]` |
| **Duration** | [X] seconds |
| **Build** | [N] files updated, [M] already up to date |
| **Netlify dashboard** | https://app.netlify.com/projects/poliksena |
| **Deploy log** | https://app.netlify.com/sites/ff0a9ecf-c1a7-4dc7-b37f-f4c8d7d72d67/deploys/[deployId] |

---

If the deploy **fails**, report the error message clearly and suggest next steps (e.g. retry, check Netlify dashboard, check for JSON syntax errors in content.json).

## Notes

- Site ID: `ff0a9ecf-c1a7-4dc7-b37f-f4c8d7d72d67`
- Always run `node build.js` first — it ensures partials are injected before files are uploaded
- The live URL may take 10–30 seconds to reflect changes after deploy completes
