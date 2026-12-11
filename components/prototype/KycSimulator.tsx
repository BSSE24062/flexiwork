"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Camera, Check, CreditCard, ScanFace } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrototype } from "./PrototypeContext";

const steps = [
  { id: 0, title: "CNIC front", icon: CreditCard, copy: "Simulate uploading the front of a Pakistani CNIC." },
  { id: 1, title: "CNIC back", icon: CreditCard, copy: "Capture the reverse with MRZ-style details." },
  { id: 2, title: "Liveness selfie", icon: ScanFace, copy: "Live face match against the CNIC photo." },
  { id: 3, title: "Approved", icon: Check, copy: "AI-KYC badge issued in under 90 seconds." },
];

export function KycSimulator() {
  const { state, dispatch } = usePrototype();
  const reduce = useReducedMotion();
  const step = steps[state.kycStep];
  const Icon = step.icon;

  return (
    <div className="grid gap-4 p-4 sm:p-5">
      <div>
        <h3 className="font-display text-base font-semibold">AI-KYC verification</h3>
        <p className="text-xs text-muted">Interactive onboarding — typically under 90 seconds.</p>
      </div>
      <div className="flex gap-2" aria-label="KYC progress">
        {steps.map((s, i) => (
          <div
            key={s.id}
            className={`h-1.5 flex-1 rounded-full ${i <= state.kycStep ? "bg-teal" : "bg-[var(--line)]"}`}
          />
        ))}
      </div>
      <motion.div
        key={step.id}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid place-items-center gap-3 rounded-2xl border border-[var(--line)] p-8 text-center"
      >
        <span className="grid size-16 place-items-center rounded-2xl bg-teal-soft text-teal">
          {state.kycStep === 2 ? <Camera className="size-7" /> : <Icon className="size-7" />}
        </span>
        <p className="font-semibold">{step.title}</p>
        <p className="max-w-xs text-sm text-muted">{step.copy}</p>
        {state.kycApproved ? (
          <p className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">
            AI-KYC Verified · 74s
          </p>
        ) : null}
      </motion.div>
      {state.kycApproved ? (
        <MagneticButton variant="ghost" onClick={() => dispatch({ type: "kycReset" })}>
          Restart KYC
        </MagneticButton>
      ) : (
        <MagneticButton onClick={() => dispatch({ type: "kycNext" })}>
          {state.kycStep === 2 ? "Run liveness match" : "Simulate upload"}
        </MagneticButton>
      )}
    </div>
  );
}
