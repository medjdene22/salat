// import SidebarNavigation from "./sidebarNavigation";
import Aside from "../aside";
import { useIsFr } from "@/hooks/use-is-fr";
// import Snowfield from "./snowfield";
import LangSwitch from "./lang-switch";
import SwitchDarkMode from "@/shared/SwitchDarkMode";
import { searchCities, type CityKey } from "../prayer/OtherCities";
import { Disclosure, DisclosureButton } from "@headlessui/react";
// import { Link, useRouter } from "@tanstack/react-router";
import Cookies from "js-cookie";
import { useSharedState } from "@/hooks/SharedStateContext";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import Snowfield from "./snowfield";
import { useNavigate } from "@tanstack/react-router";

const AsideSidebarNavigation = () => {
  const [filteredCities, setFilteredCities] = useState<
    {
      key: CityKey;
      value: string;
    }[]
  >([]);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const isFR = useIsFr();
  const { city: currentCity, setCity } = useSharedState();

  useEffect(() => {
    const results = searchCities(query, isFR ? "fr" : "ar");
    setFilteredCities(results); // Limit to 8 results
    // setQuery("");
  }, [query, isFR]);

  const serach = (serachquery: string) => {
    setQuery(serachquery);
  };

  return (
    <Aside
      openFrom={isFR ? "right" : "left"}
      type="sidebar-navigation"
      logoOnHeading
      contentMaxWidthClassName="max-w-md"
      isFr={isFR}
    >
      <div className="flex h-full flex-col" dir={isFR ? "ltr" : "rtl"}>
        <div className="flex items-center justify-end gap-x-1 my-0.5 ">
          <LangSwitch reverse onclick={() => serach("")} />
          <SwitchDarkMode iconSize="size-5" />
        </div>
        <Snowfield lang={isFR ? "fr" : "ar"} serach={serach} />
        <div className="hidden-scrollbar flex-1 overflow-x-hidden overflow-y-auto pb-3">
          <ul className="flex flex-col gap-y-1 px-2 py-2 overflow-y-auto max-h-[calc(100vh/1.3)] hidden-scrollbar">
            {filteredCities.map((cityStruct) => (
              <Disclosure
                onClick={() => {
                  Cookies.set("city", cityStruct.key);
                  setCity(cityStruct.key);
                  navigate({
                    to: isFR ? "/fr/$city" : "/$city",
                    params: { city: cityStruct.key },
                  });
                }}
                key={cityStruct.key}
                as="li"
                // className="text-neutral-900 dark:text-white"
              >
                <span
                  className={cn(
                    "flex w-full cursor-pointer rounded-lg px-3 py-2.5 text-start text-sm font-medium tracking-wide uppercase hover:bg-lime-100  dark:hover:bg-neutral-700",
                    cityStruct.key === currentCity &&
                      "bg-lime-600 hover:bg-lime-500 text-white hover:text-white dark:bg-neutral-700 ",
                  )}
                >
                  <DisclosureButton
                    as="div"
                    className="w-full text-start font-semibold"
                  >
                    {cityStruct.value}
                  </DisclosureButton>
                </span>
              </Disclosure>
            ))}
          </ul>
        </div>
      </div>
    </Aside>
  );
};

export default AsideSidebarNavigation;
