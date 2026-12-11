import Image from "next/image";

export function BrandMark({
  size = 36,
  withWordmark = false,
  inverted = false,
}: {
  size?: number;
  withWordmark?: boolean;
  inverted?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative overflow-hidden rounded-xl ring-1 ring-[var(--line)] ${inverted ? "bg-white" : "bg-[var(--paper)]"}`}
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt=""
          fill
          sizes={`${size}px`}
          className="object-cover"
          priority
        />
      </span>
      {withWordmark ? (
        <span className="font-display text-[1.05rem] font-semibold tracking-tight">
          FlexiWork
        </span>
      ) : null}
    </span>
  );
}
