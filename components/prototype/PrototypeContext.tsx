"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  defaultShift,
  matchedWorkers,
  parseShiftPrompt,
} from "@/lib/mock-data";
import { computePricing, hoursFromRange } from "@/lib/pricing";
import type {
  PrototypeAction,
  PrototypeState,
} from "./prototype-types";

const initial: PrototypeState = {
  roleMode: "business",
  deviceMode: "web",
  fullscreen: false,
  draft: defaultShift,
  pricing: computePricing(defaultShift),
  messages: [
    {
      id: "m0",
      from: "assistant",
      text: "Tell me the shift in plain language, or tap a prompt. I’ll price it, match AI-KYC workers, and simulate a fair lock.",
    },
  ],
  stage: "idle",
  matches: matchedWorkers,
  selectedWorkerId: null,
  lockedWorkerId: null,
  racingIds: [],
  kycStep: 0,
  kycApproved: false,
  checkInStamp: null,
  payoutId: null,
};

function withPricing(draft: PrototypeState["draft"]) {
  const hours = hoursFromRange(draft.start, draft.end);
  const next = { ...draft, hours };
  return { draft: next, pricing: computePricing(next) };
}

function reducer(state: PrototypeState, action: PrototypeAction): PrototypeState {
  switch (action.type) {
    case "setRole":
      return { ...state, roleMode: action.role };
    case "setDevice":
      return { ...state, deviceMode: action.device };
    case "patchDraft": {
      const { draft, pricing } = withPricing({ ...state.draft, ...action.patch });
      return { ...state, draft, pricing, stage: "idle", lockedWorkerId: null };
    }
    case "addMessage":
      return { ...state, messages: [...state.messages, action.message] };
    case "startMatch":
      return {
        ...state,
        stage: "matching",
        lockedWorkerId: null,
        racingIds: [],
        selectedWorkerId: null,
      };
    case "race":
      return {
        ...state,
        stage: "racing",
        selectedWorkerId: action.workerId,
        racingIds: state.matches.slice(0, 3).map((w) => w.id),
      };
    case "lock":
      return {
        ...state,
        stage: "locked",
        lockedWorkerId: action.workerId,
        racingIds: [],
      };
    case "checkin":
      return {
        ...state,
        stage: "checkin",
        checkInStamp: new Date().toLocaleString("en-PK", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          day: "2-digit",
          month: "short",
        }),
      };
    case "payout":
      return {
        ...state,
        stage: "paid",
        payoutId: `RST-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      };
    case "resetFlow":
      return {
        ...state,
        stage: "idle",
        lockedWorkerId: null,
        racingIds: [],
        selectedWorkerId: null,
        checkInStamp: null,
        payoutId: null,
      };
    case "kycNext":
      if (state.kycStep >= 3) return { ...state, kycApproved: true, kycStep: 3 };
      return {
        ...state,
        kycStep: (state.kycStep + 1) as PrototypeState["kycStep"],
        kycApproved: state.kycStep + 1 >= 3,
      };
    case "kycReset":
      return { ...state, kycStep: 0, kycApproved: false };
    default:
      return state;
  }
}

const PrototypeContext = createContext<{
  state: PrototypeState;
  dispatch: Dispatch<PrototypeAction>;
  applyPrompt: (prompt: string) => void;
} | null>(null);

export function PrototypeProvider({
  children,
  fullscreen = false,
}: {
  children: ReactNode;
  fullscreen?: boolean;
}) {
  const [state, dispatch] = useReducer(reducer, {
    ...initial,
    fullscreen,
    deviceMode: fullscreen ? "mobile" : "web",
  });

  useEffect(() => {
    if (state.stage !== "racing" || !state.selectedWorkerId) return;
    const winnerId = state.selectedWorkerId;
    const t = window.setTimeout(() => {
      dispatch({ type: "lock", workerId: winnerId });
    }, 1400);
    return () => window.clearTimeout(t);
  }, [state.stage, state.selectedWorkerId]);

  const value = useMemo(() => {
    function applyPrompt(prompt: string) {
      const patch = parseShiftPrompt(prompt);
      dispatch({ type: "patchDraft", patch });
      dispatch({
        type: "addMessage",
        message: { id: crypto.randomUUID(), from: "user", text: prompt },
      });
      const role = patch.role ?? state.draft.role;
      const zone = patch.zone ?? state.draft.zone;
      dispatch({
        type: "addMessage",
        message: {
          id: crypto.randomUUID(),
          from: "assistant",
          text: `Got it — ${patch.headcount ?? state.draft.headcount}× ${role} in ${zone}. Pricing updated. Hit Match workers when you’re ready.`,
        },
      });
    }
    return { state, dispatch, applyPrompt };
  }, [state]);

  return (
    <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext);
  if (!ctx) throw new Error("usePrototype must be used inside PrototypeProvider");
  return ctx;
}
