# Brain Dump — 2026-04-19 ~18:20 MDT

## What I've done
- Probed Account-EditProfile → 404 (breadcrumb reference only)
- Probed Account-ProfileResetPassword → 404
- Probed Account-ValidatePassword → 404
- Checked Roy's order history → no orders
- Tested RegisteredProducts-CheckSerialNumber → `{"success": false}` (not directly exploitable)
- DNS enumeration: found 15 resolving subdomains
- HTTP probing of subdomains — most are Akamai-firewalled (000 response)
- Discovered id.jbl.com = Indonesian SFCC storefront (out of primary scope)
- support.jbl.com = 403 DataDome challenge
- developer.jbl.com → HTTP 301 → harman.com (no content)

## What I found

### Subdomain Surface
| Subdomain | Status | Notes |
|---|---|---|
| backstage.jbl.com | 200 | BV Sampling platform — analyzed ✓ |
| id.jbl.com | 200 | Indonesian SFCC store (id_ID locale) |
| support.jbl.com | 403 DataDome | JBL support portal — DataDome protected |
| developer.jbl.com | → harman.com | No content |
| admin.jbl.com | 000 | DNS resolves (199.27.116.69) but firewall blocked |
| auth.jbl.com | 000 | DNS resolves, firewall blocked |
| sso.jbl.com | 000 | DNS resolves, firewall blocked |
| api.jbl.com | 000 | DNS resolves, firewall blocked |
| portal.jbl.com | 000 | DNS resolves, firewall blocked |
| account.jbl.com | 000 | DNS resolves, firewall blocked |
| api-payments.jbl.com | 000 | Different IP (199.27.116.101), firewall blocked |
| api-dc.jbl.com | 000 | Different IP, firewall blocked |
| api-dc-marketplace-orders.jbl.com | 000 | Different IP, firewall blocked |

Note: admin/auth/sso/api/portal/account all resolve to same Akamai IP (199.27.116.69) — likely virtual hosting on same backend, all blocked externally.

## What didn't work
- Most subdomains blocked by firewall (internal-only services)
- Roy has no orders → can't test Ordermanager with real order number
- Account-EditProfile/ProfileResetPassword/ValidatePassword endpoints → all 404

## Current hypotheses
1. **id.jbl.com** might have the same stored XSS bug (shared SFCC template) but would need Indonesian store account to verify
2. **admin/auth/sso** subdomains are internal only — not directly exploitable from outside
3. **support.jbl.com** could be interesting if DataDome can be bypassed, but requires separate investigation

## Next planned actions
1. Test PaymentInstruments-List with Roy's session
2. Check if WishList endpoints exist and have IDOR
3. Look at the Address-Add form more carefully (was it confirmed as requiring CSRF tokens?)
4. Update retro.md with subdomain findings
5. Wait for Ted session for Address-Delete IDOR

## Questions / blockers
- Ted's session needed for cross-account IDOR tests
- id.jbl.com XSS verification requires Indonesian store account
