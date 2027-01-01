import type { AnchorHTMLAttributes, PropsWithChildren } from "react";
import { route_map } from "./routes";
import { Link } from "react-router";
import { cn } from "cn";

export function ViewAvailabilityButton({
  className,
  variant = "solid",
}: PropsWithChildren<{
  className?: string | undefined;
  variant?: "solid" | "ghost";
}>) {
  const _styling = {
    container: cn(
      "transition-colors hover:cursor-pointer text-sm px-2 py-1",
      {
        "lg:px-4 lg:py-2 bg-black font-medium hover:bg-accent-1 text-white rounded-xl":
          variant === "solid",
      },
      {
        "lg:px-2 lg:py-1 border-b-2 border-transparent hover:border-accent-2 text-primary-2 transition-color":
          variant === "ghost",
      },

      className,
    ),
  };

  return (
    <Link
      to={route_map._external.airbnb}
      target="_blank"
      rel="noopener noreferrer"
    >
      <button type="button" className={_styling.container}>
        Check availability
      </button>
    </Link>
  );
}
