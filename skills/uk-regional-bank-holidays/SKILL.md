# UK Regional Bank Holidays

UK bank holidays differ by nation (`england-and-wales`, `scotland`, `northern-ireland`) and must never be treated as a single uniform calendar.

## Regional rules
- **England & Wales (`england-and-wales`):** Late August Summer Bank Holiday falls on the **last Monday of August** (e.g., `2026-08-31`). Does **not** observe St Andrew's Day or Battle of the Boyne.
- **Scotland (`scotland`):**
  - Observes **St Andrew's Day** (`2026-11-30`) as a bank holiday, whereas England & Wales and Northern Ireland do **not**.
  - Observes **2nd January** (`2026-01-02`) and an **earlier** Summer Bank Holiday on the **first Monday of August** (`2026-08-03`), whereas England & Wales and Northern Ireland observe the last Monday of August.
- **Northern Ireland (`northern-ireland`):** Observes **St Patrick's Day** (`2026-03-17`) and **Battle of the Boyne** (`2026-07-13`, substitute day when 12 July falls on Sunday).

## Working-day rule
- A **UK working day** for a given region is Monday–Friday excluding any bank holiday in that specific region.
- An agent calculating an SLA for a Scottish merchant or customer must check `scotland` holidays (e.g., `2026-11-30` is non-working in Scotland, working in England & Wales).
