# Brain Dump 017 — XSS Live Exploitation Attempts
*2026-04-19 ~18:45 MDT*

## What I've done

- Attempted live exploitation of confirmed stored XSS via profile firstname field
- Tried 5 distinct payloads across Caido replay and browser-native form submission
- Characterized WAF behavior vs server-side validation behavior
- Determined that `Roy<test>` prior evidence is sufficient for report submission

## What I found

### WAF blocks (Cloudflare 403):
- `<script>alert()</script>` — blocked (obvious XSS signature)
- `"};alert(document.domain)//` — blocked (`alert(` signature)
- `</script><img src=x onerror=print()>` — blocked (`</script` + `onerror=`)
- `</script ><img src=x onerror=print()>` — blocked (space-before-`>` variant also caught)

### Server-side rejected (form submitted, payload not stored):
- `"};document.title='XSS'//` — form submitted successfully, no WAF 403, but SFCC server-side
  name validation strips `"`, `}`, `;` from firstname field. Payload discarded, "roy-me" (prior value) retained.

### What IS stored unescaped (prior session confirmation):
- `Roy<test>` → stored as-is → reflected as `"firstname": "Roy<test>"` in script block
- This proves: `<>` accepted by server AND output is NOT HTML/JS encoded

## Key characterization

**Two separate layers blocking live exploitation:**

1. **Cloudflare WAF** — blocks `</script>`, `<script>`, event handler patterns (`onerror=`, `onload=`), `alert(`, `confirm(` in POST body content. Real-browser submission doesn't bypass WAF content inspection (DataDome affects bot scoring, not WAF rule matching).

2. **SFCC server-side name validation** — blocks `"`, `}`, `;`, likely `(`, `)` in firstname field. Strips special chars OR rejects the entire update. This prevents the JS string breakout approach (`"};...`).

**But the vulnerability is PROVEN:**
- `Roy<test>` confirmed unescaped output → `<>` are stored and reflected raw in `<script>` block
- The `</script>` breakout attack path is architecturally valid
- WAF is NOT a code-level fix — it's a perimeter control that can be bypassed with WAF bypass payloads or via any other write path to the firstname field (IDOR write, if confirmed)

## What this means for the report

Severity stays HIGH. Rationale:
1. The vulnerability exists in the template (missing output encoding)
2. WAF partial mitigation reduces exploitability but doesn't fix the root cause
3. Any IDOR write flaw that lets an attacker set another user's firstname bypasses WAF entirely (attacker controls the stored data, not the current user's form)
4. WAF rules change; architectural flaws persist

## Next actions

1. Write the final XSS report using `Roy<test>` evidence
2. Note WAF as mitigating factor (reduces CVSS from ~7.4 to ~6.5 with partial mitigation)
3. Submit via YesWeHack

## Current state
- Roy's firstname is currently "roy-me" — needs to be restored to "Roy" before/after report submission
- All XSS tests cleaned up except the "roy-me" residual value
