import React from "react";

interface DLogoProps {
  size?: number | string;
  className?: string;
  rounded?: boolean;
  inverted?: boolean;
}

export default function DLogo({
  size = 40,
  className = "",
  rounded = true,
  inverted = false,
}: DLogoProps) {
  return (
    <img
      src="/assets/logo.png"
      alt="Develvyn Group"
      width={size as number}
      height={size as number}
      className={`object-contain ${rounded ? "rounded-xl" : ""} ${className}`}
      style={{
        width: size,
        height: size,
        filter: inverted ? "brightness(0) invert(1)" : undefined,
      }}
      loading="eager"
    />
  );
}
