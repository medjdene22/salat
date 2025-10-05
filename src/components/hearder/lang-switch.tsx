import { useIsFr } from "@/hooks/use-is-fr";
import { cn } from "@/lib/utils";
import { useNavigate, useLocation } from "@tanstack/react-router";
import clsx from "clsx";
// import { startsWith } from 'lodash'
import { Globe } from "lucide-react";
import { useAside } from "../aside";
// import { useState } from 'react'
// import clsx from 'clsx'
export default function LandSwitch({
  reverse = false,
  onclick,
}: {
  reverse?: boolean;
  onclick?: () => void;
}) {
  const location = useLocation().pathname;

  const navigate = useNavigate();
  const { close } = useAside();

  // const [isOpen, setIsOpen] = useState(false)
  const languages = [
    { code: "fr", name: "Français" },
    { code: "ar", name: "العربية" },
  ];
  const isFR = useIsFr();
  const currentLanguage = isFR ? languages[1] : languages[0];

  const handleLanguageChange = () => {
    onclick?.();

    if (location.startsWith("/fr")) {
      navigate({ to: "/" });
    } else {
      navigate({ to: "/fr" });
    }
    close();
    // window.location.reload()
    // setIsOpen(false)
  };

  return (
    <div
      className={cn(
        "relative m-0 p-0 -ml-2",
        !isFR ? "font-family-be-vietnam-pro" : "font-family-Kufi",
      )}
    >
      <button
        onClick={handleLanguageChange}
        className={clsx(
          "flex items-center space-x-2 px-2 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-lg transition-colors hover:cursor-pointer",

          reverse ? "flex-row-reverse gap-x-2.5" : "flex-row",
        )}
      >
        <Globe className="w-4 h-4" />
        <span className=" text font-semibold">{currentLanguage.name}</span>
      </button>

      {/*{isOpen && (
        <>
          <div
            className="fixed inset-0 z-10 "
            onClick={() => setIsOpen(false)}
          />
          <div
            className={clsx(
              'absolute mt-2 w-48 bg-white  rounded-lg shadow-lg border border-gray-200 py-2 z-20 dark:bg-gray-900 dark:border-gray-800',
              isFR ? 'right-0' : 'left-0',
            )}
          >
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors hover:cursor-pointer ${
                  currentLanguage.code === language.code
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-200'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="text-sm font-medium">{language.name}</span>
                {currentLanguage.code === language.code && (
                  <div className="ml-auto w-2 h-2 bg-blue-600  rounded-full" />
                )}
              </button>
            ))}
          </div>
        </>
      )}*/}
    </div>
  );
}
