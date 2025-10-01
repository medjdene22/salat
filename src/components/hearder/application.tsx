import { useState, useEffect } from "react";
import { FaPlusCircle } from "react-icons/fa";
// import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import clsx from "clsx";
import ButtonCircle from "@/shared/ButtonCircle";

import { getApps2, type SectionWithKey } from "@/data/global";
import { cn } from "@/lib/utils";

const Application = ({
  className,
  isFr,
  scrollDirection,
}: {
  className?: string;
  isFr: boolean;
  scrollDirection: "up" | "down";
}) => {
  // const [isOpen, setIsOpen] = useState(false) // manual open state

  const [apps, setApps] = useState<Array<SectionWithKey>>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  // const pubLink = isFr ?

  useEffect(() => {
    async function fetchData() {
      setApps(await getApps2());
      setLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  }, [scrollDirection]);

  if (loading) return null; // or a loader

  return (
    <div
      className={className}
      // onMouseEnter={() => setIsOpen(true)}
      // onMouseLeave={() => setIsOpen(false)}
    >
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          asChild
          // as={ButtonCircle}
          className="relative cursor-pointer border-none "
          // plain
        >
          <ButtonCircle className="bg-[#eef5fd] dark:bg-neutral-800" plain>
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
          </ButtonCircle>
        </PopoverTrigger>

        <PopoverContent
          // transition
          // anchor={{ to: 'bottom', gap: 16 }}
          className={cn(
            "z-50 w-80 rounded-xl shadow-lg ring-1 ring-black/5 mx-auto sm:mx-2 mt-4.5 p-0 ",
            // scrollDirection === 'down' ? '-translate-y-full' : 'translate-y-0',
          )}
        >
          <div
            className="relative flex flex-col gap-y-0 bg-neutral-50 px-6 py-4 dark:bg-slate-800 rounded-xl"
            dir={isFr ? "ltr" : "rtl"}
          >
            <div className="grid grid-cols-3  text-center auto-rows-fr my-2">
              {apps.map((appItem) => (
                <a
                  key={appItem.links.fr} // unique key
                  href={appItem.links[isFr ? "fr" : "ar"]}
                  className={clsx(
                    "flex flex-col items-center space-y-2 hover:bg-[#f1f3f4] pt-2 rounded-md dark:hover:bg-slate-700 text-[#4A4A4A] dark:text-neutral-300",
                    isFr
                      ? "font-family-be-vietnam-pro "
                      : "font-family-Kufi py-6",
                  )}
                >
                  <div
                    className="w-10 h-10"
                    style={{ color: appItem.color }}
                    dangerouslySetInnerHTML={{
                      __html: appItem.img,
                    }}
                  />
                  <span className="text-sm font-medium">
                    {appItem.text[isFr ? "fr" : "ar"]}
                  </span>
                </a>
              ))}
            </div>

            <div className="text-[#4A4A4A] dark:text-neutral-300 flex items-center justify-center gap-x-1 cursor-pointer hover:bg-neutral-200 py-2 rounded-2xl dark:hover:bg-slate-700 ">
              <FaPlusCircle />
              <a
                className="font-semibold text-sm"
                href={`https://ana.fibladi.com/${isFr ? "fr" : "ar"}/ads/create/`}
              >
                {isFr
                  ? "Publier une annonce gratuite"
                  : "انشر إعلانًك مجانا"}{" "}
              </a>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default Application;
