# Faster Payments vs BACS Refund SLA

When promising or auditing a UK refund deadline, distinguish **Faster Payments** from **BACS**:

## Payment rail comparison
- **Faster Payments (FPS):**
  - Operates **24/7/365**, including weekends and UK bank holidays.
  - Typical settlement: **seconds to 2 hours** (same calendar day).
  - Do **not** add BACS 3-working-day or bank-holiday delays to FPS transfers unless an internal manual-review hold applies.
- **BACS (Direct Credit / Direct Debit):**
  - Operates **only on UK working days** with a **16:00 cutoff** and **3-working-day cycle**.
  - Refunds sent via BACS after Friday 16:00 or before a regional bank holiday must include both the **cutoff rollover** and **bank-holiday skip**.

## Decision rule
- Always verify the **rail** (`fps` vs `bacs`) and **region** (`england-and-wales`, `scotland`, `northern-ireland`) before quoting a settlement date.
