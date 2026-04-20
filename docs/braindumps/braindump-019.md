# Brain Dump 019 — Escaping Analysis + Dead Ends Confirmed
*2026-04-19 ~22:40 MDT*

## What I've done
- Tested lastname `\"` (backslash + doublequote) payload via Burp
- Analyzed all JS files for secondary `userprofile.firstname` usage
- Confirmed Neuraflash chat bot vector

## What I found

### Lastname escaping — FULL escaping confirmed
- Input `\"};print()/*` → output `\\\"};print()/*` in script block
- Server escapes BOTH `\` → `\\` AND `"` → `\"`
- Produces `\\\"` in output — `\\` (one backslash char) + `\"` (escaped quote, NOT string terminator)
- Backslash bypass dead — server does proper JSON-style escaping on lastname

### Neuraflash bot vector — DEAD
- `nfChatPageContext.firstName = userprofile.firstname` found at harman.js:8864, 9297
- bot.js is loaded dynamically and would receive the raw firstname value
- BUT `neuraflashEnabled: false` on EVERY captured page
- Dead end — widget not enabled on ca.jbl.com captured pages

### Current state
- Server: `firstname` blocks `"` `}` `;` (rejected silently)
- Server: `lastname` allows `"` `}` `;` BUT escapes `\` → `\\` AND `"` → `\"`
- WAF: blocks any POST body containing "script" as substring (case insensitive)
- Only path left: WAF bypass for `</script>`

## What worked
- Found secondary userprofile.firstname usage (nfChatPageContext) — dead end but worth knowing

## What didn't work
- Backslash escape bypass — server does full escaping, not partial
- Neuraflash bot DOM XSS — widget disabled

## Current status
- XSS: PROVEN (raw reflection confirmed) but live execution blocked by WAF + server escaping
- Report is strong without live execution — `<svg><animate onbegin=print()>` stored raw in script block is sufficient proof
- WAF bypass options remain: chunked TE, multipart, null byte

## Next actions
See /home/caphe/jxscout/harman-js/!!!NEXT_PAYLOAD.txt
