import { cn } from "@/lib/utils";
import type React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "icon-only";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#2E7D32] text-white hover:bg-[#1B5E20] active:bg-[#1B5E20] shadow-sm hover:shadow-md",
  secondary:
    "border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent hover:bg-[#2E7D32]/8 active:bg-[#2E7D32]/12",
  ghost:
    "text-[#2E7D32] bg-transparent hover:bg-[#2E7D32]/8 active:bg-[#2E7D32]/12",
  danger:
    "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm hover:shadow-md",
  "icon-only":
    "w-10 h-10 p-0 flex items-center justify-center text-foreground hover:bg-muted active:bg-muted/80",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3.5 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  disabled,
  loading,
  type = "button",
  ...rest
}: ButtonProps) {
  const isIconOnly = variant === "icon-only";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32] focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:pointer-events-none",
        isIconOnly ? "rounded-full" : "rounded-full",
        variantClasses[variant],
        !isIconOnly && sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {loading && (
        <svg
          className="animate-spin w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
