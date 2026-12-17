import test from "node:test";
import assert from "node:assert/strict";
import { computeBacsSettlement, isWorkingDay } from "../src/sla.mjs";

test("1. Normal weekday before 16:00 cutoff settles on Day 3 (Tue -> Thu)", () => {
  const res = computeBacsSettlement({
    submittedDate: "2026-06-09", // Tuesday
    submittedHour: 11,
    region: "england-and-wales",
  });
  assert.equal(res.day1, "2026-06-09");
  assert.equal(res.settlementDate, "2026-06-11");
});

test("2. Friday after 16:00 cutoff rolls Day 1 to Monday and settles Wednesday", () => {
  const res = computeBacsSettlement({
    submittedDate: "2026-06-12", // Friday
    submittedHour: 17,
    region: "england-and-wales",
  });
  assert.equal(res.day1, "2026-06-15");
  assert.equal(res.settlementDate, "2026-06-17");
});

test("3. England & Wales Summer Bank Holiday (2026-08-31) skips Monday", () => {
  const res = computeBacsSettlement({
    submittedDate: "2026-08-28", // Friday after cutoff
    submittedHour: 17,
    region: "england-and-wales",
  });
  assert.equal(isWorkingDay("2026-08-31", "england-and-wales"), false);
  assert.equal(res.day1, "2026-09-01"); // Tuesday
  assert.equal(res.settlementDate, "2026-09-03"); // Thursday
});

test("4. Scotland-only holiday (St Andrew's Day 2026-11-30) differs from England & Wales", () => {
  assert.equal(isWorkingDay("2026-11-30", "scotland"), false);
  assert.equal(isWorkingDay("2026-11-30", "england-and-wales"), true);

  const scotlandRes = computeBacsSettlement({
    submittedDate: "2026-11-27", // Friday after cutoff
    submittedHour: 17,
    region: "scotland",
  });
  const ewRes = computeBacsSettlement({
    submittedDate: "2026-11-27",
    submittedHour: 17,
    region: "england-and-wales",
  });

  assert.equal(scotlandRes.settlementDate, "2026-12-03"); // skips Nov 30
  assert.equal(ewRes.settlementDate, "2026-12-02");
});
