import { cn } from "@/lib/utils";

const logoMaskUrl = 'url("/imperio-mark.svg")';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Imperio logo"
      className={cn("brand-mark inline-block shrink-0 bg-primary", className)}
      style={{
        maskImage: logoMaskUrl,
        WebkitMaskImage: logoMaskUrl,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
