# BACS 3-Working-Day Settlement & Cutoff Rollover

BACS Direct Credit and Direct Debit operate on a strict **3-working-day clearing cycle** (`Day 1: Input -> Day 2: Processing -> Day 3: Entry/Settlement`) using UK bank-clearing working days.

## Cutoff rollover rule
- Standard BACS submission cutoff is **16:00 UK local time** on a working day.
- Submissions **at or before 16:00** on a working day start `Day 1` on that same working day (settling 2 working days later, i.e., `Day 3`).
- Submissions **after 16:00** on a working day, or on a **weekend/regional bank holiday**, roll `Day 1` forward to the **next working day**.
- Example (Friday post-cutoff): A BACS instruction submitted on **Friday at 17:15** rolls `Day 1` to **Monday** (assuming Monday is not a bank holiday), so `Day 2` is Tuesday and `Day 3` settlement is **Wednesday**.
- If Monday is a **bank holiday**, `Day 1` rolls to **Tuesday**, `Day 2` is Wednesday, and `Day 3` settlement is **Thursday**.
