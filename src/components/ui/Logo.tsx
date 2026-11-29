import { Link } from "@tanstack/react-router";
import { cn } from "../../lib/utils";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn("group inline-flex cursor-pointer items-center gap-2", className)}
      aria-label="Twisttex International — back to top"
    >
      <span className="relative block h-[4.5rem] w-[7rem] shrink-0 overflow-hidden sm:h-20 sm:w-[7.75rem] lg:h-[5.625rem] lg:w-[8.625rem]">
        <img
          src="/logo.png"
          alt=""
          className={cn(
            "absolute -left-3 -top-[1.6rem] h-32 w-32 max-w-none sm:-left-[0.875rem] sm:-top-[1.8125rem] sm:h-36 sm:w-36 lg:-left-[0.9375rem] lg:-top-8 lg:h-40 lg:w-40",
            tone === "light" ? "brightness-0 invert" : ""
          )}
          width={3200}
          height={3200}
        />
      </span>
    </Link>
  );
}
