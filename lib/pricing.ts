export type ShiftDraft = {
  role: string;
  city: string;
  zone: string;
  start: string;
  end: string;
  hours: number;
  rate: number;
  headcount: number;
};

export type PricingBreakdown = {
  hours: number;
  rate: number;
  headcount: number;
  workerGrossTotal: number;
  workerGrossEach: number;
  workerFeeEach: number;
  workerFeeTotal: number;
  workerNetEach: number;
  clientFee: number;
  serviceFee: number;
  clientTotal: number;
  serviceTier: string;
};

const MIN_SERVICE = 30;
const MAX_SERVICE = 150;

function zoneDistanceKm(zone: string): number {
  const z = zone.toLowerCase();
  if (z.includes("gulberg") || z.includes("dha") || z.includes("blue area")) return 3.2;
  if (z.includes("johar") || z.includes("bahria") || z.includes("f-7")) return 6.8;
  if (z.includes("township") || z.includes("i-8") || z.includes("clifton")) return 11.4;
  return 5;
}

export function computeServiceFee(headcount: number, zone: string): {
  fee: number;
  tier: string;
} {
  let base = 30;
  if (headcount >= 2) base = 50;
  if (headcount >= 3) base = 80;
  if (headcount >= 5) base = 120;

  const km = zoneDistanceKm(zone);
  let distanceAdd = 0;
  if (km > 5) distanceAdd += 20;
  if (km > 10) distanceAdd += 30;

  const fee = Math.min(MAX_SERVICE, Math.max(MIN_SERVICE, base + distanceAdd));
  const tier =
    fee <= 40 ? "Near-zone micro" : fee <= 70 ? "Standard city (avg ~PKR 50)" : "Peak / multi-headcount";
  return { fee, tier };
}

export function hoursFromRange(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let minutes = eh * 60 + em - (sh * 60 + sm);
  if (minutes <= 0) minutes += 24 * 60;
  return Math.round((minutes / 60) * 10) / 10;
}

export function computePricing(draft: ShiftDraft): PricingBreakdown {
  const hours = draft.hours || hoursFromRange(draft.start, draft.end);
  const workerGrossEach = Math.round(hours * draft.rate);
  const workerGrossTotal = workerGrossEach * draft.headcount;
  const workerFeeEach = Math.round(workerGrossEach * 0.03);
  const workerFeeTotal = workerFeeEach * draft.headcount;
  const workerNetEach = workerGrossEach - workerFeeEach;
  const clientFee = Math.round(workerGrossTotal * 0.1);
  const { fee: serviceFee, tier: serviceTier } = computeServiceFee(
    draft.headcount,
    draft.zone,
  );
  const clientTotal = workerGrossTotal + clientFee + serviceFee;

  return {
    hours,
    rate: draft.rate,
    headcount: draft.headcount,
    workerGrossTotal,
    workerGrossEach,
    workerFeeEach,
    workerFeeTotal,
    workerNetEach,
    clientFee,
    serviceFee,
    clientTotal,
    serviceTier,
  };
}

export function formatPkr(value: number): string {
  return `PKR ${value.toLocaleString("en-PK")}`;
}
