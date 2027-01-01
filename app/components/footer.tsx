import { Link } from "react-router";
import { FullLogo } from "./logo";
import { ViewAvailabilityButton } from "./view-availability-button";

export function Footer() {
  return (
    <footer className="hidden h-16 md:flex px-8 border-t py-12 items-center">
      <FullLogo />
      <div className="grow" />
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs text-black/50 text-center">
          © 2026 Dahlia and Cedar Hospitality
        </span>
        <Link
          to="mailto:stay@dahliaandcedar.com?subject=The%20Garden%20Apartment%20Inquiry"
          className="text-accent-1 text-sm"
        >
          stay@dahliaandcedar.com
        </Link>
      </div>
      <div className="grow" />
      <ViewAvailabilityButton />
    </footer>
  );
}
