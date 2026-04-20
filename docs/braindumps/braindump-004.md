# Brain Dump — 2026-04-19 ~17:30 MDT (Session Resumed / Phase 3 Continued)

## What I've done
- Session resumed from context compaction
- Read runtime-config.js (backstage.jbl.com/config/v1/runtime-config.js) — 34KB
- Checked S3 bucket listing (sampling-photos-prod.s3.amazonaws.com)
- Reviewed backstage.jbl.com response headers

## What I found

### CRITICAL — AWS Cognito Credentials Exposed in Public JS (backstage.jbl.com)

`window.BV_SAMPLING_CONFIG` in `/config/v1/runtime-config.js` exposes:

```json
{
  "identityPoolId": "us-east-1:f2c49d29-5f2a-487c-95cd-20f6df1c4172",
  "userPoolId": "us-east-1_MtOJ4nef5",
  "userPoolWebClientId": "1bv6f6nvnk7ukfqdggccnlds9e",
  "imagingServiceKey": "cuD7zwVRl3UzofKcsVUxRXxGha3nuNTGNI4jygZ0ngnLc",
  "region": "us-east-1"
}
```

**Cognito Identity Pool** (`us-east-1:f2c49d29-5f2a-487c-95cd-20f6df1c4172`):
- If unauthenticated identities are enabled → GetId + GetCredentialsForIdentity yields real AWS temp creds
- These could allow listing/reading S3 buckets, invoking Lambda, accessing DynamoDB, etc.
- This is the highest-impact item to test

**imagingServiceKey** (`cuD7zwVRl3UzofKcsVUxRXxGha3nuNTGNI4jygZ0ngnLc`):
- Bazaarvoice PassKey for photo submissions on behalf of JBL
- Could allow uploading arbitrary photos/content as JBL on jbl.com product pages

**Cognito User Pool** (`us-east-1_MtOJ4nef5` / client `1bv6f6nvnk7ukfqdggccnlds9e`):
- With pool ID + client ID, can attempt user registration, auth, and potentially user enumeration
- Standard Amplify/Cognito setup

### S3 Bucket — Not Publicly Listable
- `sampling-photos-prod.s3.amazonaws.com` → 403 AccessDenied
- Expected — photos are public (fetchable via URL) but directory listing is blocked

### backstage.jbl.com Response Headers (from the CDN-served config endpoint)
- Has CSP: `default-src 'self'; script-src 'self' 'nonce-...' 'strict-dynamic'`
- `x-frame-options: DENY`
- NOTE: This CSP is on Bazaarvoice's CDN, not on JBL's server — confirms backstage.jbl.com SPA
  proxies config through jbl.com domain, but app JS runs from bazaarvoice.com CDN

## What worked
- Runtime config revealed AWS Cognito credentials in plaintext

## What didn't work
- S3 bucket listing (403 as expected)

## Current hypotheses
1. **Cognito identity pool may allow unauthenticated access** → AWS temp creds → bucket read/write → HIGH/CRITICAL
2. **imagingServiceKey** is a passive info disclosure finding regardless of Cognito result
3. All three Cognito params together constitute a sensitive credential exposure even if impact is limited

## Next planned actions
1. Test if Cognito Identity Pool allows unauthenticated GetId (aws CLI, non-destructive)
2. If creds obtained, check what permissions they have (GetCallerIdentity, list-buckets — read-only)
3. Document findings, write formal report for Stored XSS finding

## Questions / blockers
- Are Bazaarvoice Cognito pools in scope for Harman YesWeHack program?
  → Yes — exposed through backstage.jbl.com (in scope), and misconfiguration is attributable to JBL/Harman config
- Should NOT actually exercise any write permissions if creds are obtained
