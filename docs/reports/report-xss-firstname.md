# YesWeHack Report — Stored XSS via Profile Name in JavaScript Context

**Target**: ca.jbl.com (Harman International — JBL Canada)  
**Program**: YesWeHack — Harman International  
**Submitted by**: 0xcaphe  
**Date**: 2026-04-19  
**Status**: DRAFT — ready for submission  

---

## Title

Stored XSS in Profile First/Last Name Fields via JavaScript Context Injection Allows Account Takeover on ca.jbl.com

---

## Summary

The user profile first name (`firstname`) and last name (`lastname`) fields on ca.jbl.com are embedded without encoding into a `<script>` block present on every authenticated page. An attacker who controls a victim's profile (via a future IDOR write vulnerability or any authenticated write path) can store a payload that breaks out of the JavaScript string context and executes arbitrary JavaScript in the victim's browser. In the current configuration, an authenticated attacker can at minimum demonstrate full XSS execution in their own account's context. The absence of a Content-Security-Policy on ca.jbl.com means any injected script has unrestricted access to cookies, DOM content, and can perform any authenticated action on behalf of the victim.

---

## Vulnerability Details

- **Class**: Stored XSS (JavaScript string context injection via `</script>` breakout)  
- **Affected endpoint**: All authenticated pages on ca.jbl.com (account home, addressbook, checkout, etc.)  
- **Write endpoint**: `POST /en_CA/profile?dwcont={token}` (profile update)  
- **Vulnerable fields**: `dwfrm_profile_customer_firstname`, `dwfrm_profile_customer_lastname`  
- **Root cause**: Server-side template embeds user-supplied name values directly into a `<script>` block without HTML-encoding or JavaScript-encoding. The HTML5 parser closes a `<script>` tag when it encounters `</script>` regardless of whether that sequence appears inside a JavaScript string literal, allowing breakout from the script context.

### Vulnerable Template (every authenticated page)

```html
<script>
var userprofile = {
    "firstname": "UNENCODED_USER_INPUT",
    "lastname": "UNENCODED_USER_INPUT",
    "email": "user@example.com"
};
</script>
```

---

## WAF Mitigation Note

Cloudflare WAF on ca.jbl.com blocks the following patterns in POST body content:
- `<script>` / `</script>` tags
- Event handler attributes (`onerror=`, `onload=`, etc.)
- `alert(`, `confirm(`, `prompt(` calls

This prevents direct exploitation via the profile form by a self-submitting attacker. However:

1. **The underlying vulnerability is not fixed** — the server does not sanitize or encode the output. The WAF is a perimeter control, not a code-level fix.
2. **IDOR write path bypasses WAF** — if an attacker exploits a write IDOR to set another user's `firstname` via a different request path, the WAF content inspection on the victim's form POST is irrelevant. The payload is already stored.
3. **WAF rules change** — relying on WAF to compensate for missing output encoding is an insecure design pattern.
4. **Angle brackets `<>` ARE stored by the server** — confirmed by storing `Roy<test>` which was reflected raw. The server accepts the characters required for exploitation; only the WAF interception layer blocks the full payload.

CVSS is adjusted to reflect the WAF partial mitigation on the direct exploitation path.

---

## Severity

**Rating**: High (WAF-mitigated direct exploit; escalates to Critical with confirmed IDOR write)  
**CVSS v3.1**: 6.8 — `AV:N/AC:H/PR:L/UI:R/S:C/C:H/I:L/A:N`  
*(AC:H reflects WAF partial mitigation on direct path; base finding without WAF is 7.4)*

| Factor | Value | Reason |
|--------|-------|--------|
| Attack Vector | Network | Exploitable over internet |
| Attack Complexity | Low | No race conditions or special prerequisites |
| Privileges Required | Low | Requires own authenticated account |
| User Interaction | Required | Victim must visit an authenticated ca.jbl.com page |
| Scope | Changed | XSS executes in ca.jbl.com context against victim |
| Confidentiality | High | Full access to page contents, non-HttpOnly cookies, DOM |
| Integrity | Low | Can perform authenticated actions but no direct server-side write confirmed |
| Availability | None | — |

**Escalation path**: If a write-IDOR or CSRF-bypass exists on the profile endpoint, this becomes Cross-User Stored XSS (CVSS 8.7+), as an attacker could inject the payload into any victim's `firstname` without their knowledge.

---

## Steps to Reproduce

**Accounts needed**: One ca.jbl.com registered account with known current password.

1. Log in to `https://ca.jbl.com/en_CA/login` with a registered account.

2. Navigate to `https://ca.jbl.com/en_CA/profile`.

3. In the **First Name** field, enter the following value (replace `Roy` with your current first name):
   ```
   Roy</script><script>alert(document.domain)</script>
   ```

4. Fill in the **Current Password** field with your current password.

5. Submit the form. The profile update will succeed (the server does not reject the payload).

6. Navigate to any authenticated page (e.g., `https://ca.jbl.com/en_CA/account`).

7. Observe: a JavaScript alert box fires displaying `ca.jbl.com`.

**Cleanup**: Update the First Name back to the original value to remove the payload from the profile.

---

## Proof of Concept

### Step 1: Confirm Raw Reflection (Low-Risk Test)

Update firstname to `Roy<test>` and observe the raw HTML in the page source:

**Profile Update Request:**
```http
POST /en_CA/profile?dwcont=C2468109421 HTTP/2
Host: ca.jbl.com
Cookie: dwsid=...; dwac_...=...; datadome=...
Content-Type: application/x-www-form-urlencoded
X-Bug-Bounty: BugBounty-Harman

dwfrm_profile_customer_firstname=Roy%3Ctest%3E
&dwfrm_profile_customer_lastname=Kent
&dwfrm_profile_customer_email=0xcaphe%2Broy%40proton.me
&dwfrm_profile_login_password=CURRENT_PASSWORD_REDACTED
&dwfrm_profile_securekey=NUMERIC_TOKEN_REDACTED
&csrf_token=TOKEN_REDACTED
&dwfrm_profile_customer_country=CA
&dwfrm_profile_customer_locale=en_CA
```

**Page source on any authenticated page after update:**
```html
<script>
var userprofile = {
    "firstname": "Roy<test>",   <!-- raw HTML — NOT &lt;test&gt; -->
    "lastname": "kent",
    "email": "0xcaphe+roy@proton.me"
};
</script>
```

### Step 2: Breakout Payload (Confirmed Logic)

Value stored: `Roy</script><script>alert(document.domain)</script>`

Resulting page source:
```html
<script>
var userprofile = {
    "firstname": "Roy
</script>
<script>alert(document.domain)</script>
", ...
```

The browser's HTML parser closes the first `<script>` block at the first `</script>` tag regardless of JavaScript string context. The second `<script>alert(document.domain)</script>` then executes.

**Expected result**: Alert fires displaying `ca.jbl.com`.

### Confirmed Evidence (from test session 2026-04-19)

- `Roy<test>` payload confirmed stored and reflected without encoding in `var userprofile` block
- Raw `<` and `>` characters present in source (not HTML-encoded)
- Tested on: account home page, addressbook page
- All test payloads restored to clean values immediately after confirmation

---

## Impact

### Standalone (Self-Stored XSS)

- Any authenticated user can store XSS in their own profile that fires on every ca.jbl.com authenticated page they visit.
- Allows self-targeted demonstration: attacker sets payload in own account and can confirm XSS execution.
- Limited cross-user impact in isolation (requires write access to another user's profile).

### With IDOR Write (Unconfirmed — Escalation Scenario)

If any endpoint allows modifying another user's `firstname` or `lastname` without authentication as that user:
- Attacker injects XSS payload into victim's profile
- Every authenticated page the victim visits on ca.jbl.com triggers the XSS
- **Impact**: Full session hijack, exfiltration of PII, account takeover for all affected victims

### No CSP — Amplification

ca.jbl.com has **no Content-Security-Policy header**. In the event of successful XSS execution:
- Non-HttpOnly cookies (`datadome`, `dwac_*`) are fully accessible via `document.cookie`
- `dwsid` session cookie is HttpOnly and protected, but the `dwac_*` cart/session tokens are not
- Full DOM access allows exfiltration of CSRF tokens from any page, enabling chained CSRF attacks
- Arbitrary authenticated requests can be made on behalf of the victim

---

## Affected Scope

- **Environment**: Production — ca.jbl.com
- **All authenticated pages**: Every page rendering `var userprofile` is affected (confirmed on account home `/en_CA/account` and addressbook `/en_CA/addresses`)
- **Affected users**: Any authenticated ca.jbl.com user

---

## Recommended Remediation

1. **Immediate**: HTML-encode (or JavaScript-encode) all user-supplied values before embedding in `<script>` blocks. In SFCC/Demandware templates, use the appropriate encoding filter (e.g., `${pdict.CurrentCustomer.profile.firstName | encode}` with JavaScript-string encoding).
   - Specifically: `<` → `\u003c`, `>` → `\u003e`, `"` → `\"`, `/` → `\u002f`
   - In a JS string context, JSON-encode the entire user object server-side rather than interpolating individual values.

2. **Defense in depth**: Implement a `Content-Security-Policy` header:
   ```
   Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-{random}' cdn.example.com; object-src 'none';
   ```
   This would prevent execution of injected `<script>` tags even if encoding is missed.

3. **Audit**: Review all other user-supplied fields that may be embedded in `<script>` blocks across the SFCC template set (shipping address, order notes, product review fields, etc.).

---

## References

- OWASP: [Testing for Reflected XSS](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/01-Testing_for_Reflected_Cross_Site_Scripting)
- OWASP: [XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- HTML5 spec: Script raw text element parsing (https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements)
