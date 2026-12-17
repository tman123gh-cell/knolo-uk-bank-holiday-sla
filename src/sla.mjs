const REGIONAL_HOLIDAYS_2026 = {
  "england-and-wales": new Set([
    "2026-01-01", "2026-04-03", "2026-04-06", "2026-05-04",
    "2026-05-25", "2026-08-31", "2026-12-25", "2026-12-28",
  ]),
  scotland: new Set([
    "2026-01-01", "2026-01-02", "2026-04-03", "2026-05-04",
    "2026-05-25", "2026-08-03", "2026-11-30", "2026-12-25", "2026-12-28",
  ]),
  "northern-ireland": new Set([
    "2026-01-01", "2026-03-17", "2026-04-03", "2026-04-06",
    "2026-05-04", "2026-05-25", "2026-07-13", "2026-08-31",
    "2026-12-25", "2026-12-28",
  ]),
};

function toIsoDate(d) {
  return d.toISOString().slice(0, 10);
}

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return toIsoDate(d);
}

export function isWorkingDay(isoDate, region = "england-and-wales") {
  const holidays = REGIONAL_HOLIDAYS_2026[region];
  if (!holidays) {
    throw new Error(`Unknown UK region: ${region}`);
  }
  const day = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
  if (day === 0 || day === 6) return false;
  return !holidays.has(isoDate);
}

export function nextWorkingDay(isoDate, region = "england-and-wales") {
  let cur = isoDate;
  while (!isWorkingDay(cur, region)) {
    cur = addDays(cur, 1);
  }
  return cur;
}

export function computeBacsSettlement({ submittedDate, submittedHour, region = "england-and-wales" }) {
  // Day 1 starts today only if it's a working day and <= 16:00; otherwise next working day.
  let day1 = isWorkingDay(submittedDate, region) && submittedHour < 16
    ? submittedDate
    : nextWorkingDay(addDays(submittedDate, 1), region);

  if (!isWorkingDay(day1, region)) {
    day1 = nextWorkingDay(day1, region);
  }

  // Advance 2 more working days (Day 2 -> Day 3)
  let cur = day1;
  let remaining = 2;
  while (remaining > 0) {
    cur = addDays(cur, 1);
    if (isWorkingDay(cur, region)) {
      remaining -= 1;
    }
  }
  return { day1, settlementDate: cur };
}
