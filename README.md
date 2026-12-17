# knolo-uk-bank-holiday-sla

Deterministic UK regional bank-holiday and BACS / Faster Payments SLA Knowledge Pack for [Knolo](https://github.com/HiveForensics-AI/knolo-core) (Apache-2.0).

## What this pack covers
- **UK Regional Bank Holidays** (`skills/uk-regional-bank-holidays/SKILL.md`): England & Wales vs. Scotland (e.g., St Andrew's Day `2026-11-30`, early August Summer Bank Holiday `2026-08-03`) vs. Northern Ireland.
- **BACS 3-Working-Day Settlement & Cutoff Rollover** (`skills/bacs-settlement-cycle/SKILL.md`): 16:00 UK cutoff rollover rules across weekends and regional bank holidays.
- **Faster Payments vs. BACS Refund SLA** (`skills/faster-payments-vs-bacs/SKILL.md`): 24/7/365 FPS settlement vs. working-day BACS clearing.

## Image Pin (`export/skills.v5`)
- **sha256:** `b258efec5952e5dd42269c9289f1ac4734555b662644da0dcc85b3359fe18476`
- **stateRoot:** `sha256-0c53c8d43f674d75a9a58bb216897fd57badf1e6e5634edc0977c7d84535c988`

## Reproduce & Verify
```bash
npm install
npm test
npx knolo verify ./export/skills.v5
npx knolo receipt verify ./receipt.json --pack ./export/skills.v5
npx knolo receipt cite ./receipt.json --pack ./export/skills.v5
```

### Verified Receipt Output (`qr_16d8c1516f774e7ab618226c`)
```json
{
  "ok": true,
  "version": "knolo-receipt-bundle-v1",
  "type": "openclaw-knolo-query-v1",
  "receiptId": "qr_16d8c1516f774e7ab618226c",
  "byteSha256": "b258efec5952e5dd42269c9289f1ac4734555b662644da0dcc85b3359fe18476",
  "stateRoot": "sha256-0c53c8d43f674d75a9a58bb216897fd57badf1e6e5634edc0977c7d84535c988",
  "principal": "box:reader",
  "redactedCaller": true,
  "integrity": "record-and-replay",
  "decision": "allow"
}
```
