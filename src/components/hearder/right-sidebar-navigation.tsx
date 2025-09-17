import SidebarNavigation from "./sidebarNavigation";
import Aside from "../aside";
import { useIsFr } from "@/hooks/use-is-fr";
import Snowfield from "./snowfield";
import LangSwitch from "./lang-switch";
import SwitchDarkMode from "@/shared/SwitchDarkMode";
import { CITIES } from "../prayer/OtherCities";
import { Disclosure, DisclosureButton } from "@headlessui/react";
import { Link, useRouter } from "@tanstack/react-router";
import Cookies from "js-cookie";
import { useSharedState } from "@/hooks/SharedStateContext";
import { cn } from "@/lib/utils";

const AsideSidebarNavigation = () => {
  const isFR = useIsFr();
  const { city: currentCity, setCity } = useSharedState();

  return (
    <Aside
      openFrom={isFR ? "right" : "left"}
      type="sidebar-navigation"
      logoOnHeading
      contentMaxWidthClassName="max-w-md"
      isFr={isFR}
    >
      <div className="flex h-full flex-col" dir={isFR ? "ltr" : "rtl"}>
        {/*<Snowfield lang={isFR ? "fr" : "ar"} />*/}
        <div className="hidden-scrollbar flex-1 overflow-x-hidden overflow-y-auto py-3">
          <ul className="flex flex-col gap-y-1 px-2 py-2 overflow-y-auto max-h-[calc(100vh/1.3)] hidden-scrollbar">
            {CITIES.map((city) => (
              <Disclosure
                onClick={() => {
                  Cookies.set("city", city);
                  setCity(city);
                }}
                key={city}
                as="li"
                // className="text-neutral-900 dark:text-white"
              >
                <span
                  className={cn(
                    "flex w-full cursor-pointer rounded-lg px-3 py-2.5 text-start text-sm font-medium tracking-wide uppercase hover:bg-lime-100 hover:text-neutral-800 dark:hover:bg-neutral-700",
                    city === currentCity &&
                      "bg-lime-600 hover:bg-lime-500 text-white hover:text-white dark:bg-neutral-700",
                  )}
                >
                  <DisclosureButton
                    as="div"
                    className="w-full text-start font-semibold"
                  >
                    {city}
                  </DisclosureButton>
                </span>
              </Disclosure>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-x-2.5 mt-2">
            <SwitchDarkMode />
            <LangSwitch />
          </div>
        </div>
      </div>
    </Aside>
  );
};

export default AsideSidebarNavigation;
