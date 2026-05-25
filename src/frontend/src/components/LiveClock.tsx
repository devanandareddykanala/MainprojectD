import { useEffect, useState } from "react";

interface LiveClockProps {
  className?: string;
}

export default function LiveClock({ className = "" }: LiveClockProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      const now = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(`${now} IST`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      data-ocid="live_clock.display"
      className={`font-mono text-sm tabular-nums text-white ${className}`}
    >
      {time}
    </span>
  );
}
