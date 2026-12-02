interface LioIconProps {
  size?: number;
  variant?: "cobalt" | "white";
  className?: string;
}

export function LioIcon({
  size = 32,
  variant = "cobalt",
  className = "",
}: LioIconProps) {
  if (variant === "white") {
    return (
      <div
        style={{ width: size, height: size }}
        className={`inline-flex items-center justify-center bg-white rounded-[26%] p-[6%] shrink-0 ${className}`}
      >
        <img
          src="/assets/lio-icon.png"
          alt="LioApply"
          className="w-full h-full object-contain rounded-[22%]"
        />
      </div>
    );
  }

  return (
    <img
      src="/assets/lio-icon.png"
      alt="LioApply"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 object-contain rounded-[24%] ${className}`}
    />
  );
}

interface LioLockupProps {
  iconSize?: number;
  textClassName?: string;
  variant?: "cobalt" | "white";
}

export function LioLockup({
  iconSize = 28,
  textClassName = "text-lg",
  variant = "cobalt",
}: LioLockupProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <LioIcon size={iconSize} variant={variant} />
      <span
        className={`font-display font-extrabold tracking-[-0.03em] text-white ${textClassName}`}
      >
        LioApply
      </span>
    </span>
  );
}
