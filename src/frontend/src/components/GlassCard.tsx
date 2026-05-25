import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  brandColor?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function GlassCard({
  children,
  className,
  brandColor,
  hover = false,
  onClick,
  style,
}: GlassCardProps) {
  const borderStyle = brandColor
    ? {
        borderColor: `${brandColor}40`,
        boxShadow: `0 8px 32px ${brandColor}18`,
      }
    : undefined;

  return (
    <div
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={{ ...borderStyle, ...style }}
      className={cn(
        "relative rounded-2xl border bg-white/80 backdrop-blur-md",
        "border-white/60 shadow-glass",
        hover &&
          "cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-glass-elevated",
        onClick && "cursor-pointer",
        className,
      )}
    >
      {brandColor && (
        <div
          className="absolute inset-x-0 top-0 h-1 rounded-t-2xl"
          style={{
            background: `linear-gradient(90deg, ${brandColor}, ${brandColor}80)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
