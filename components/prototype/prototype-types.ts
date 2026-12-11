import type { PricingBreakdown, ShiftDraft } from "@/lib/pricing";
import type { MatchedWorker } from "@/lib/mock-data";

export type RoleMode = "business" | "worker";
export type DeviceMode = "web" | "mobile";
export type FlowStage =
  | "idle"
  | "matching"
  | "racing"
  | "locked"
  | "checkin"
  | "paid";

export type ChatMessage = {
  id: string;
  from: "user" | "assistant";
  text: string;
};

export type PrototypeState = {
  roleMode: RoleMode;
  deviceMode: DeviceMode;
  fullscreen: boolean;
  draft: ShiftDraft;
  pricing: PricingBreakdown;
  messages: ChatMessage[];
  stage: FlowStage;
  matches: MatchedWorker[];
  selectedWorkerId: string | null;
  lockedWorkerId: string | null;
  racingIds: string[];
  kycStep: 0 | 1 | 2 | 3;
  kycApproved: boolean;
  checkInStamp: string | null;
  payoutId: string | null;
};

export type PrototypeAction =
  | { type: "setRole"; role: RoleMode }
  | { type: "setDevice"; device: DeviceMode }
  | { type: "patchDraft"; patch: Partial<ShiftDraft> }
  | { type: "addMessage"; message: ChatMessage }
  | { type: "startMatch" }
  | { type: "race"; workerId: string }
  | { type: "lock"; workerId: string }
  | { type: "checkin" }
  | { type: "payout" }
  | { type: "resetFlow" }
  | { type: "kycNext" }
  | { type: "kycReset" };
