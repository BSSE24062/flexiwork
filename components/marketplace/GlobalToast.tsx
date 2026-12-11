"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

export function GlobalToast() {
  const { toast, dismissToast } = useMarketplace();
  const { pick } = useI18n();

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.en}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className="fixed bottom-5 right-5 z-[80] flex max-w-md items-center gap-3 rounded-2xl border border-teal/20 bg-teal px-4 py-3.5 text-sm font-medium text-white shadow-[var(--shadow-lg)]"
          role="status"
        >
          <CheckCircle2 className="size-5 shrink-0 text-volt" />
          <span className="leading-snug">{pick(toast)}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="ml-1 grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="size-3.5" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
