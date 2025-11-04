import * as Headless from "@headlessui/react";
import { Link as RouterLink, useNavigate } from "@tanstack/react-router";
import React, { forwardRef } from "react";

interface Props extends React.ComponentPropsWithoutRef<"a"> {
  to?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

export const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { to, onClick, ...rest },
  ref,
) {
  const closeHeadless = Headless.useClose();
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);

    // Close Headless UI menu/interactive element
    closeHeadless();

    // Navigate using TanStack Router
    navigate({ to });
  };

  return (
    <Headless.DataInteractive>
      <RouterLink {...rest} ref={ref} to={to} onClick={handleClick} />
    </Headless.DataInteractive>
  );
});
