import clsx from "clsx";
import { Link, useLocation } from "@tanstack/react-router";
import React from "react";
import logoUrl from "@/fibladi-logo.svg?url";

interface Props {
  className?: string;
  textclassName?: string;
  size?: string;
  label?: string;
}

const Logo: React.FC<Props> = ({
  className,
  textclassName,
  size = "size-12 sm:size-14",
  label = "News", // default text
}) => {
  const pathname = useLocation().pathname;

  const homePath = pathname.startsWith("/news/fr")
    ? "/news/fr"
    : pathname.startsWith("/news/")
      ? "/news"
      : pathname;

  return (
    <Link
      to={homePath}
      className={clsx(
        "flex items-center gap-2.5", // flex + vertical centering + space between
        className,
        size,
      )}
    >
      <img src={logoUrl} alt="Logo" className="h-full" />
      <span
        className={clsx(
          "text-xl font-semibold tracking-tight  text-neutral-950 sm:text-3xl lg:text-3xl dark:text-white ",
          textclassName,
          !textclassName && "text-pretty",
        )}
      >
        {label}
      </span>
    </Link>
  );
};

export default Logo;
