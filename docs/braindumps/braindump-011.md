# Brain Dump — 2026-04-19 ~19:30 MDT (Context Resume)

## What I've done
- Context resumed from previous session that ran out of context window
- Updated user-a.txt (Ted) with newer dwsid=7leT2d8ga... (account-session-expire=1776640823506)
- Updated user-b.txt (Roy) with newer dwsid=Q4_T9LfQXb... (account-session-expire=1776640820345)
- About to execute Address-Delete IDOR test immediately

## Sessions Status
- Sessions from prior conversation context — may be stale
- Roy (user-b): dwsid=Q4_T9LfQXb... (most recent provided by user)
- Ted (user-a): dwsid=7leT2d8ga... (most recent provided by user)
- DataDome risk: sessions may expire within 2-3 minutes of automated use

## IDOR Test Plan
- Target: Address-Delete endpoint
- Attacker: Ted (customerNo 12984829, NO addresses)
- Victim: Roy (customerNo 12984866, has "apartment" and "xsstest")
- Attack: Ted's session + Ted's csrf_token → DELETE AddressID=apartment (Roy's address)
- Vulnerable: {"status": "ok"} → Roy's apartment deleted
- Secure: {"status": "error"} or login redirect

## Next planned actions
1. GET Ted's addressbook with full browser headers → extract csrf_token
2. Immediately POST Address-Delete with Ted's session, Roy's addressID
3. Verify Roy's addressbook to confirm if "apartment" survived
4. Log everything to idor-test-log.md
