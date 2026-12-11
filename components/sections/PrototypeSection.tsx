import { PrototypeApp } from "@/components/prototype/PrototypeApp";
import { Reveal } from "@/components/motion/Reveal";

export function PrototypeSection() {
  return (
    <section id="prototype" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal">
          Working prototype
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Post a shift, watch matching, lock, check in, get paid.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Toggle Business vs Worker and Web vs Mobile app. Every control is live with mock data — no
          dead buttons.
        </p>
      </Reveal>
      <div className="mt-8">
        <PrototypeApp />
      </div>
    </section>
  );
}
