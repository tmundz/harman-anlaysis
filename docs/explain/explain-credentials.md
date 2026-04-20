# Explanation: Sensitive Credentials in backstage.jbl.com Runtime Config

## Where They Are

**URL**: `https://backstage.jbl.com/config/v1/runtime-config.js`

This is a **public, unauthenticated JavaScript file** — no login required, no auth headers needed. Any browser or curl command can fetch it. It is served by JBL's Backstage Pass influencer/sampling portal.

The file contains `window.BV_SAMPLING_CONFIG` which hardcodes:

```javascript
window.BV_SAMPLING_CONFIG = {
  "identityPoolId": "us-east-1:f2c49d29-5f2a-487c-95cd-20f6df1c4172",
  "userPoolId":     "us-east-1_MtOJ4nef5",
  "userPoolWebClientId": "1bv6f6nvnk7ukfqdggccnlds9e",
  "imagingServiceKey":   "cuD7zwVRl3UzofKcsVUxRXxGha3nuNTGNI4jygZ0ngnLc",
  "region":        "us-east-1",
  ...
};
```

To view it yourself: open a browser, go to `https://backstage.jbl.com/config/v1/runtime-config.js`, and search for `identityPoolId`.

---

## What Each Credential Is

| Field | What It Is | Used For |
|-------|-----------|----------|
| `identityPoolId` | AWS Cognito Identity Pool ID | Grants temporary AWS credentials to app users |
| `userPoolId` | AWS Cognito User Pool ID | The user database for backstage.jbl.com accounts |
| `userPoolWebClientId` | Cognito App Client ID | Authenticates the web app to the User Pool |
| `imagingServiceKey` | Bazaarvoice PassKey | API key for submitting photos/media to Bazaarvoice on behalf of JBL |

---

## How Each Was Confirmed Real

### 1. Identity Pool (identityPoolId)

Called the AWS Cognito Identity API directly from command line:

```
POST https://cognito-identity.us-east-1.amazonaws.com/
Content-Type: application/x-amz-json-1.1
X-Amz-Target: AWSCognitoIdentityService.GetId

{"IdentityPoolId": "us-east-1:f2c49d29-5f2a-487c-95cd-20f6df1c4172"}
```

**Response received**:
```json
{"__type":"NotAuthorizedException","message":"Unauthenticated access is not supported for this identity pool."}
```

**Why this confirms it's real**: A non-existent pool ID returns `ResourceNotFoundException` ("Identity pool ... does not exist"). Getting `NotAuthorizedException` proves the pool **exists and is live** — it just has unauthenticated access disabled. The pool is real; that specific attack vector is blocked.

### 2. User Pool + App Client (userPoolId + userPoolWebClientId)

Called the Cognito user auth API:

```
POST https://cognito-idp.us-east-1.amazonaws.com/
Content-Type: application/x-amz-json-1.1
X-Amz-Target: AWSCognitoIdentityProviderService.SignUp

{
  "ClientId": "1bv6f6nvnk7ukfqdggccnlds9e",
  "Username": "probe-test@example.invalid",
  "Password": "TestProbe123!@#",
  "UserAttributes": [{"Name": "email", "Value": "probe-test@example.invalid"}]
}
```

**Response received**:
```json
{
  "__type": "UserLambdaValidationException",
  "message": "PreSignUp failed with error Cannot read properties of null (reading 'InviteToken')."
}
```

**Why this confirms it's real**: The request reached the AWS Lambda pre-signup trigger. A fake Client ID or Pool ID would return `ResourceNotFoundException`. The error `Cannot read properties of null (reading 'InviteToken')` means:
1. The User Pool is real and accepting requests
2. The App Client ID is valid
3. The pre-signup Lambda exists and ran
4. Registration is gated behind an invite token — open registration is blocked

Additional test — ForgotPassword for user enumeration:

```
POST https://cognito-idp.us-east-1.amazonaws.com/
X-Amz-Target: AWSCognitoIdentityProviderService.ForgotPassword

{"ClientId": "1bv6f6nvnk7ukfqdggccnlds9e", "Username": "nobody@nowhere.invalid"}
```

**Response**: `{"CodeDeliveryDetails": {"AttributeName": "email", "Destination": "n***@n***"}}`

Returns fake success for non-existent users (`PreventUserExistenceErrors` is enabled). Confirms the pool is properly configured — user enumeration is blocked.

### 3. imagingServiceKey (Bazaarvoice PassKey)

Not directly tested against a write API (to avoid causing actual side effects on JBL.com). The key is embedded in the same `BV_SAMPLING_CONFIG` object alongside the other confirmed-real AWS credentials. The Bazaarvoice PassKey is used by the Member App JavaScript to submit product photos and reviews to Bazaarvoice's API (`api-us.sampling.prod.bazaarvoice.com`) on behalf of JBL.

If valid, this key could allow unauthorized media submissions on JBL.com product pages.

---

## Attack Scenarios (Tested + Untested)

| Scenario | Status | Result |
|----------|--------|--------|
| Get unauthenticated AWS temp credentials via Identity Pool | Tested | BLOCKED — `NotAuthorizedException` |
| Register account without invite via User Pool SignUp | Tested | BLOCKED — pre-signup Lambda requires InviteToken |
| Enumerate registered users via ForgotPassword | Tested | BLOCKED — `PreventUserExistenceErrors` enabled |
| Use imagingServiceKey to submit unauthorized content to jbl.com | Not tested | Unknown — requires Bazaarvoice API call |

---

## Significance

Even though the most severe attack vectors are blocked, the credentials being publicly accessible constitutes:

1. **Defense-in-depth violation**: If AWS or Bazaarvoice changes the pool/key permissions, or if a new exploit path is discovered for Cognito, the exposed IDs immediately become exploitable without any additional recon
2. **Attack surface reduction failure**: The Identity Pool ID, User Pool ID, and App Client ID are all that an attacker needs to launch auth attacks against the backstage.jbl.com user base (password spraying, credential stuffing, token theft)
3. **imagingServiceKey scope unknown**: The Bazaarvoice PassKey's full permissions were not characterized — it may allow content manipulation

---

## Remediation

Move runtime configuration to a server-side endpoint that requires authentication before serving, or strip sensitive identifiers and replace them with non-sensitive aliases resolved server-side. Cognito pools should be referenced from server code only, not embedded in public client JavaScript.
