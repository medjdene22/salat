import { useState, useEffect } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import clsx from "clsx";
import ButtonCircle from "@/shared/ButtonCircle";

import { getApps2, type SectionWithKey } from "@/data/global";

const Application = ({
  className,
  isFr,
}: {
  className?: string;
  isFr: boolean;
}) => {
  // const [isOpen, setIsOpen] = useState(false) // manual open state

  const [apps, setApps] = useState<Array<SectionWithKey>>([]);
  const [loading, setLoading] = useState(true);

  // const pubLink = isFr ?

  useEffect(() => {
    async function fetchData() {
      setApps(await getApps2());
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return null; // or a loader

  return (
    <div
      className={className}
      // onMouseEnter={() => setIsOpen(true)}
      // onMouseLeave={() => setIsOpen(false)}
    >
      <Popover>
        <PopoverButton
          as={ButtonCircle}
          className="relative cursor-pointer"
          plain
        >
          <span className="sr-only">Open main menu</span>
          <svg width="24" height="24" fill="currentColor">
            <circle cx="3" cy="3" r="2.5"></circle>
            <circle cx="12" cy="3" r="2.5"></circle>
            <circle cx="21" cy="3" r="2.5"></circle>
            <circle cx="3" cy="12" r="2.5"></circle>
            <circle cx="12" cy="12" r="2.5"></circle>
            <circle cx="21" cy="12" r="2.5"></circle>
            <circle cx="3" cy="21" r="2.5"></circle>
            <circle cx="12" cy="21" r="2.5"></circle>
            <circle cx="21" cy="21" r="2.5"></circle>
          </svg>
        </PopoverButton>

        <PopoverPanel
          transition
          anchor={{ to: "bottom", gap: 16 }}
          className="z-40 w-80 rounded-3xl shadow-lg ring-1 ring-black/5 transition duration-200 ease-in-out data-closed:translate-y-1 data-closed:opacity-0"
        >
          <div
            className="relative flex flex-col gap-y-6 bg-slate-200 px-6 py-4 dark:bg-slate-800 "
            dir={isFr ? "ltr" : "rtl"}
          >
            <div className="grid grid-cols-3  text-center auto-rows-fr">
              {apps.map((appItem) => (
                <a
                  key={appItem.links.fr} // unique key
                  href={appItem.links[isFr ? "fr" : "ar"]}
                  className={clsx(
                    "flex flex-col items-center space-y-2 hover:bg-slate-300 pt-2 p-2 rounded-md dark:hover:bg-slate-700",
                    !isFr && "p-4",
                  )}
                >
                  <div
                    className="w-10 h-10"
                    style={{ color: appItem.color }}
                    dangerouslySetInnerHTML={{
                      __html: appItem.img,
                    }}
                  />
                  <span className="text-sm">
                    {appItem.text[isFr ? "fr" : "ar"]}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-center gap-x-3 cursor-pointer hover:bg-slate-300 py-2 rounded-2xl dark:hover:bg-slate-700">
              <FaPlusCircle />
              <a
                href={`https://ana.fibladi.com/${isFr ? "fr" : "ar"}/ads/create/`}
              >
                {isFr ? "Publier une annonce gratuite" : "انشر إعلانًا مجانيًا"}
              </a>
            </div>
          </div>
        </PopoverPanel>
      </Popover>
    </div>
  );
};

export default Application;
