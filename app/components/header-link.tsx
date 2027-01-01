import type { AnchorHTMLAttributes, PropsWithChildren } from "react";
import { Link } from "react-router";

export function HeaderTag({
  children,
  ...rest
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) {
  return (
    <Link
      className="xl:text-base text-black py-2 border-b border-transparent hover:border-accent-1 transition-colors text-sm"
      to={rest.href ?? ""}
      {...rest}
    >
      {children}
    </Link>
  );
}
