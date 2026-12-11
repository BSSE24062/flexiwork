import Image from "next/image";

export function BrandMark({
  size = 34,
  withWordmark = false,
  subtitle,
  light = false,
}: {
  size?: number;
  withWordmark?: boolean;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="relative inline-flex shrink-0 items-center justify-center"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo-mark.png"
          alt="FlexiWork"
          width={size}
          height={size}
          className={`h-full w-full object-contain ${light ? "brightness-0 invert" : ""}`}
          priority
        />
      </span>
      {withWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.2rem] font-bold tracking-tight ${
              light ? "text-white" : "text-teal"
            }`}
          >
            FlexiWork
          </span>
          {subtitle ? (
            <span
              className={`mt-0.5 text-[10px] font-semibold tracking-wide ${
                light ? "text-white/75" : "text-muted"
              }`}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
