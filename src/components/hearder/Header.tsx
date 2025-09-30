// import { getNavMegaMenu } from '@/data/navigation'
// import { getAllPosts } from '@/data/posts'
// import { Button } from '@/shared/Button'
import Logo from "@/shared/Logo";
// import { PlusIcon } from '@heroicons/react/24/outline'
import clsx from "clsx";
import { FC } from "react";
// import AvatarDropdown from './AvatarDropdown'
import HamburgerBtnMenu from "./HamburgerBtnMenu";
import { Button } from "@/shared/Button";
import { PlusIcon } from "@heroicons/react/24/outline";
// import SearchModal from './SearchModal'
// import MegaMenuPopover from './MegaMenuPopover'
// import NotifyDropdown from './NotifyDropdown'
// import SearchModal from './SearchModal'
// import LangSwitch from './lang-switch'
import { useIsFr } from "@/hooks/use-is-fr";
import Application from "./application";
import { useLocation } from "@tanstack/react-router";

interface HeaderProps {
  bottomBorder?: boolean;
  className?: string;
}

const Header: FC<HeaderProps> = ({ bottomBorder, className }) => {
  // const megamenu = await getNavMegaMenu()
  // const featuredPosts = (await getAllPosts()).slice(0, 2)
  const pathname = useLocation().pathname;

  const isFR = useIsFr();

  return (
    <header
      dir={isFR ? "ltr" : "rtl"}
      className={clsx(
        "relative z-20 bg-[#eef5fd] dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 ",
        bottomBorder && "border-b",
        !bottomBorder && "has-[.header-popover-full-panel]:border-b",
        isFR ? "font-family-be-vietnam-pro" : "font-family-Kufi",

        className,
      )}
    >
      <div className="container flex h-20 justify-between gap-x-2.5">
        {/* Left section */}
        <div className="flex items-center ">
          <div className="mx-2.5 flex ">
            <HamburgerBtnMenu type="product-quick-view" />
          </div>
          <Logo
            label={isFR ? "Horaires des prières" : "أوقات الصلاة"}
            textclassName=" text-nowrap"
          />
        </div>

        {/* Right section */}
        <div className="ms-auto flex items-center justify-end gap-x-2">
          {/* <MegaMenuPopover megamenu={megamenu} featuredPosts={featuredPosts} className="hidden lg:block" /> */}
          {/*<div className="ms-6 me-3 hidden h-10 border-l-2 lg:block" />*/}
          <div className="hidden sm:block">
            <Button className="h-10 px-3!" plain>
              <PlusIcon className="size-5!" />
              <a
                href={`https://ana.fibladi.com/${isFR ? "fr" : "ar"}/ads/create/`}
                className="font-semibold text-base"
              >
                {isFR ? "Post" : "أنشر"}
              </a>
            </Button>
          </div>

          {/*<div className="-ms-1.5">
            <SearchModal type="type1" />
          </div>*/}
          {/*<LangSwitch />*/}

          <Application isFr={isFR} />

          {/* <NotifyDropdown className="me-3" /> */}
          {/* <AvatarDropdown /> */}
          <div className="ms-2.5 hidden sm:flex ">
            <HamburgerBtnMenu type="sidebar-navigation" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
